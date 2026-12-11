
const Project = require("../models/Project");

// Get All Projects
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Single Project
const getProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            project
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid project ID"
        });
    }
};

// Create Project (Admin)
const createProject = async (req, res) => {
    try {
        const {
            title,
            description,
            imageUrl,
            techStack,
            githubUrl,
            liveUrl,
            featured
        } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        if (techStack !== undefined && !Array.isArray(techStack)) {
            return res.status(400).json({
                success: false,
                message: "techStack must be an array"
            });
        }

        const project = await Project.create({
            title,
            description,
            imageUrl,
            techStack,
            githubUrl,
            liveUrl,
            featured
        });

        res.status(201).json({
            success: true,
            project
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update Project (Admin)
const updateProject = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "imageUrl",
            "techStack",
            "githubUrl",
            "liveUrl",
            "featured"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (
            updates.techStack !== undefined &&
            !Array.isArray(updates.techStack)
        ) {
            return res.status(400).json({
                success: false,
                message: "techStack must be an array"
            });
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            project
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Project (Admin)
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid project ID"
        });
    }
};

module.exports = {
    getProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject
};
