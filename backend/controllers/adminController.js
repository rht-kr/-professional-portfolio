
const Message = require("../models/Message");
const Project = require("../models/Project");

// Dashboard Statistics
const getStats = async (req, res) => {
    try {
        const totalMessages = await Message.countDocuments();
        const unreadMessages = await Message.countDocuments({
            status: "unread"
        });
        const totalProjects = await Project.countDocuments();

        res.status(200).json({
            success: true,
            stats: {
                totalMessages,
                unreadMessages,
                totalProjects
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Messages
const getMessages = async (req, res) => {
    try {
        const messages = await Message.find()
            .sort({ createdAt: -1 })
            .limit(100);

        res.status(200).json({
            success: true,
            count: messages.length,
            messages
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Mark Message as Read
const markAsRead = async (req, res) => {
    try {
        const message = await Message.findByIdAndUpdate(
            req.params.id,
            { status: "read" },
            { new: true }
        );

        if (!message) {
            return res.status(404).json({
                success: false,
                message: "Message not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Message marked as read",
            data: message
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid message ID"
        });
    }
};

// Delete Message
const deleteMessage = async (req, res) => {
    try {
        const message = await Message.findByIdAndDelete(req.params.id);

        if (!message) {
            return res.status(404).json({
                success: false,
                message: "Message not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Message deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid message ID"
        });
    }
};

module.exports = {
    getStats,
    getMessages,
    markAsRead,
    deleteMessage
};
