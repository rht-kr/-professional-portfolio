import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ projects: 0, messages: 0, unreadMessages: 0 });
    const [projects, setProjects] = useState([]);
    const [messages, setMessages] = useState([]);
    const [status, setStatus] = useState("");
    const [formOpen, setFormOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [projectForm, setProjectForm] = useState({
        title: "", description: "", imageUrl: "", techStack: "", githubUrl: "", liveUrl: "", featured: false,
    });

    useEffect(() => {
        const token = localStorage.getItem("portfolio_admin_token");
        if (!token) {
            navigate("/admin");
            return;
        }

        const load = async () => {
            try {
                const [projectData, statsData, messageData] = await Promise.all([
                    apiRequest("/api/projects"),
                    apiRequest("/api/admin/stats", { headers: { Authorization: `Bearer ${token}` } }),
                    apiRequest("/api/admin/messages", { headers: { Authorization: `Bearer ${token}` } }),
                ]);
                setProjects(projectData.projects || []);
                setStats({
                    projects: statsData.stats?.totalProjects || projectData.count || 0,
                    messages: statsData.stats?.totalMessages || 0,
                    unreadMessages: statsData.stats?.unreadMessages || 0,
                });
                setMessages(messageData.messages || []);
            } catch (error) {
                setStatus(error.message);
                if (error.message.includes("authorized") || error.message.includes("token")) navigate("/admin");
            }
        };
        load();
    }, [navigate]);

    const logout = () => {
        localStorage.removeItem("portfolio_admin_token");
        navigate("/admin");
    };

    const resetProjectForm = () => {
        setEditingId(null);
        setProjectForm({ title: "", description: "", imageUrl: "", techStack: "", githubUrl: "", liveUrl: "", featured: false });
    };

    const submitProject = async (event) => {
        event.preventDefault();
        const token = localStorage.getItem("portfolio_admin_token");
        const payload = {
            ...projectForm,
            techStack: projectForm.techStack.split(",").map((item) => item.trim()).filter(Boolean),
        };
        try {
            const path = editingId ? `/api/projects/${editingId}` : "/api/projects";
            await apiRequest(path, {
                method: editingId ? "PUT" : "POST",
                headers: { Authorization: `Bearer ${token}` },
                body: JSON.stringify(payload),
            });
            setStatus("");
            setFormOpen(false);
            resetProjectForm();
            const data = await apiRequest("/api/projects");
            setProjects(data.projects || []);
        } catch (error) {
            setStatus(error.message);
        }
    };

    const editProject = (project) => {
        setEditingId(project._id);
        setProjectForm({
            title: project.title || "",
            description: project.description || "",
            imageUrl: project.imageUrl || "",
            techStack: (project.techStack || []).join(", "),
            githubUrl: project.githubUrl || "",
            liveUrl: project.liveUrl || "",
            featured: Boolean(project.featured),
        });
        setFormOpen(true);
    };

    const deleteProject = async (projectId) => {
        if (!window.confirm("Delete this project?")) return;
        const token = localStorage.getItem("portfolio_admin_token");
        try {
            await apiRequest(`/api/projects/${projectId}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });
            setProjects((items) => items.filter((item) => item._id !== projectId));
        } catch (error) {
            setStatus(error.message);
        }
    };

    return (
        <main className="admin-page">
            <div className="dashboard">
                <header className="dashboard-head">
                    <div><Link className="brand" to="/">ROHIT<span>.DEV</span></Link><h1>Admin Dashboard</h1></div>
                    <button className="button" onClick={logout}>Logout</button>
                </header>
                {status && <div className="form-status error">{status}</div>}
                <div className="dashboard-stats">
                    <div className="dashboard-stat"><span>Total Projects</span><strong>{stats.projects}</strong></div>
                    <div className="dashboard-stat"><span>Total Messages</span><strong>{stats.messages}</strong></div>
                    <div className="dashboard-stat"><span>Unread Messages</span><strong>{stats.unreadMessages}</strong></div>
                </div>
                <section className="admin-panel">
                    <div className="dashboard-head"><h2>Projects</h2><button className="button" onClick={() => { resetProjectForm(); setFormOpen((open) => !open); }}>Add Project</button></div>
                    {formOpen && (
                        <form className="contact-form" onSubmit={submitProject}>
                            <div className="field-row">
                                <input required placeholder="Project title" value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} />
                                <input placeholder="Image URL" value={projectForm.imageUrl} onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })} />
                            </div>
                            <textarea required placeholder="Description" value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} />
                            <input placeholder="Technologies (comma separated)" value={projectForm.techStack} onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })} />
                            <div className="field-row">
                                <input placeholder="GitHub URL" value={projectForm.githubUrl} onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })} />
                                <input placeholder="Live URL" value={projectForm.liveUrl} onChange={(e) => setProjectForm({ ...projectForm, liveUrl: e.target.value })} />
                            </div>
                            <label><input type="checkbox" checked={projectForm.featured} onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })} /> Featured project</label>
                            <button className="button primary" type="submit">{editingId ? "Update Project" : "Create Project"}</button>
                        </form>
                    )}
                    {projects.length === 0 ? <p className="form-status">No projects found.</p> : (
                        <table className="admin-table"><thead><tr><th>Name</th><th>Featured</th><th>Actions</th></tr></thead>
                            <tbody>{projects.map((project) => <tr key={project._id}><td>{project.title}</td><td>{project.featured ? "Yes" : "No"}</td><td><button className="button" onClick={() => editProject(project)}>Edit</button>{" "}<button className="button" onClick={() => deleteProject(project._id)}>Delete</button></td></tr>)}</tbody>
                        </table>
                    )}
                </section>
                <section className="admin-panel">
                    <h2>Contact Messages</h2>
                    {messages.length === 0 ? <p className="form-status">No messages found.</p> : (
                        <table className="admin-table"><thead><tr><th>Name</th><th>Email</th><th>Status</th></tr></thead>
                            <tbody>{messages.map((message) => <tr key={message._id}><td>{message.name}</td><td>{message.email}</td><td>{message.status}</td></tr>)}</tbody>
                        </table>
                    )}
                </section>
            </div>
        </main>
    );
};

export default AdminDashboard;
