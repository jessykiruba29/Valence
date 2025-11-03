import { create } from "zustand";
import axios from "axios";
import { io } from "socket.io-client";

export const Chats = create((set, get) => ({
  messages: [],
  users: [],
  sidebarUsers: [],
  texted: [],
  selectedUser: null,
  isUsersLoad: false,
  isMsgLoad: false,
  myId: null,
  profile: null,
  name: null,
  email: null,
  socket: null,

  getProfile: async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/me`, {
        withCredentials: true,
      });
      set({ 
        profile: res.data.profile, 
        name: res.data.name, 
        email: res.data.email,
        myId: res.data._id // Set myId here when getting profile
      });
    } catch (error) {
      console.log(error.message);
    }
  },

  setProfile: (newProfile) => set({ profile: newProfile }),

  getUsers: async () => {
    set({ isUsersLoad: true });
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/message/users`, {
        withCredentials: true,
      });
      set({ users: res.data });
    } catch (error) {
      console.error(error.message);
    } finally {
      set({ isUsersLoad: false });
    }
  },

  sendMessage: async (messageData) => {
    try {
      const { socket } = get();
      const res = await axios.post(
        `${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/message/send/${messageData.receiver}`,
        messageData,
        { withCredentials: true }
      );
      
      // Add to local state immediately for sender
      set((state) => ({ messages: [...state.messages, res.data] }));
      
      // Emit via socket
      if (socket && socket.connected) {
        socket.emit("send msg", res.data);
      }
    } catch (error) {
      console.error("sendMessage error:", error);
    }
  },

 addtoSide: async (user) => {
  const { sidebarUsers, myId } = get();

  // 🚫 Prevent self-chat
  if (user._id === myId) {
    console.warn("⚠️ Cannot chat with yourself.");
    return;
  }

  const exists = sidebarUsers.find((u) => u._id === user._id);
  if (!exists) {
    set((state) => ({
      sidebarUsers: [...state.sidebarUsers, user],
    }));
  }

  set({ selectedUser: user });
}
,

  loadSidebarUsers: async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/texted`, {
        withCredentials: true,
      });
      set({ sidebarUsers: res.data, texted: res.data });
    } catch (err) {
      console.error("Failed to load sidebar users:", err);
    }
  },

  getMessages: async (userId) => {
    set({ isMsgLoad: true });
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/message/${userId}`, {
        withCredentials: true,
      });
      set({ messages: res.data });
    } catch (error) {
      console.error(error.message);
    } finally {
      set({ isMsgLoad: false });
    }
  },

  setMyId: (id) => set({ myId: id }),
  setSelectedUser: (selectedUser) => set({ selectedUser }),

  connectSocket: () => {
    const { socket: existingSocket, myId } = get();
    
    // If socket already exists and is connected, return
    if (existingSocket && existingSocket.connected) {
      console.log("✅ Socket already connected:", existingSocket.id);
      return;
    }

    // Clean up old socket if exists
    if (existingSocket) {
      console.log("⚠️ Disconnecting old socket...");
      existingSocket.removeAllListeners();
      existingSocket.disconnect();
    }

    // Create new socket connection
    const newSocket = io(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}`, {
      withCredentials: true,
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    newSocket.on("connect", () => {
      console.log("✅ CONNECTED TO SOCKET SERVER:", newSocket.id);
      // Join user's personal room for private messages
      if (myId) {
        newSocket.emit("join", myId);
      }
    });

    newSocket.on("receive msg", (data) => {
      const { messages, selectedUser, myId, sidebarUsers } = get();
      
      // Check if message is duplicate
      const isDuplicate = messages.some((msg) => msg._id === data._id);
      if (isDuplicate) return;

      // Check if message is for current user
      const isForMe = data.receiver === myId || data.sender === myId;
      if (!isForMe) return;

      if (data.sender === myId && data.receiver === myId) {
  console.warn("Ignoring self-sent message");
  return;
}

      // Check if message belongs to current chat
      const isCurrentChat = 
        selectedUser && 
        (data.sender === selectedUser._id || data.receiver === selectedUser._id);

      // Add to messages if current chat
      if (isCurrentChat) {
        set({ messages: [...messages, data] });
      }

      // Update sidebar users if needed
      const otherUserId = data.sender === myId ? data.receiver : data.sender;
      const isInSidebar = sidebarUsers.some(u => u._id === otherUserId);
      
      if (!isInSidebar) {
        // Fetch user info if not in sidebar
        get().fetchAndAddUserToSidebar(otherUserId);
      }
    });

    newSocket.on("disconnect", (reason) => {
      console.log("❌ DISCONNECTED from socket server:", reason);
      if (reason === "io server disconnect") {
        // The disconnection was initiated by the server, need to reconnect manually
        newSocket.connect();
      }
    });

    newSocket.on("connect_error", (err) => {
      console.log("Socket connection error:", err.message);
    });

    set({ socket: newSocket });
  },

  fetchAndAddUserToSidebar: async (userId) => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_BACKEND_BASEURL}/auth/user/${userId}`, {
        withCredentials: true,
      });
      set(state => ({
        sidebarUsers: [...state.sidebarUsers, res.data]
      }));
    } catch (err) {
      console.error("Failed to fetch user:", err);
    }
  },

  disconnectSocket: () => {
    const { socket } = get();
    if (socket) {
      socket.removeAllListeners();
      socket.disconnect();
      set({ socket: null });
    }
  },

  addMessage: (msg) => set((state) => ({
    messages: [...state.messages, msg],
  })),
}));