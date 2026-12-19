import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import SectionTitle from "../components/SectionTitle";
import { apiEndpoints } from "../config/api";
import { portfolioData } from "../data/portfolioData";

const adminAuthStorage = "portfolio-admin-auth";
const emptyAdminAuth = { username: "", password: "" };

const getLocalDashboard = () => ({
  profile: {
    id: 1,
    name: portfolioData.profile?.name || "Dandi Prayogatama",
    title: portfolioData.profile?.title || "",
    headline: portfolioData.profile?.headline || "",
    subheadline: portfolioData.profile?.subheadline || "",
    location: portfolioData.profile?.location || "",
    email: portfolioData.profile?.email || "",
    phone: portfolioData.profile?.phone || "",
    linkedin: portfolioData.profile?.linkedin || "",
    github: portfolioData.profile?.github || "",
    portfolioNode: portfolioData.profile?.portfolioNode || "",
    cvUrl: portfolioData.profile?.cvUrl || "",
    imageUrl: portfolioData.profile?.image || "",
  },
  expertise: (portfolioData.expertise || []).map((item, index) => ({
    id: index + 1,
    sortOrder: index + 1,
    title: item.title,
    eyebrow: item.eyebrow,
    description: item.description,
    tools: item.tools || [],
  })),
  projects: (portfolioData.projects || []).map((project, index) => ({
    id: index + 1,
    projectId: project.id,
    slug: project.slug || project.id,
    title: project.title,
    category: project.category,
    year: project.year,
    type: project.type,
    role: project.role,
    summary: project.summary,
    context: project.context,
    problem: project.problem,
    solution: project.solution,
    displayOrder: index + 1,
    sortOrder: index + 1,
    featured: project.featured ? 1 : 0,
    visualLabel: project.visualLabel || "",
    imageUrl: project.image || "",
    videoUrl: project.video || "",
    githubUrl: project.githubUrl || "",
    liveDemoUrl: project.liveDemoUrl || "",
    responsibilities: project.responsibilities || [],
    tools: project.tools || [],
    results: project.results || [],
    lessonsLearned: project.lessonsLearned || [],
    gallery: project.gallery || [],
    links: project.links || [],
  })),
  skillGroups: (portfolioData.skillGroups || []).map((s, index) => ({
    id: index + 1,
    sortOrder: index + 1,
    title: s.title || s.name,
    score: s.score || 85,
    level: s.level || "Experience",
    usage: s.usage || "",
    tools: s.tools || "",
  })),
  timeline: (portfolioData.timeline || []).map((t, index) => ({
    id: index + 1,
    sortOrder: index + 1,
    period: t.period,
    title: t.title || t.role,
    org: t.org || t.organization,
    description: t.description || t.summary,
  })),
  contactMessages: [],
});

const readStoredAdminAuth = () => {
  try {
    return JSON.parse(sessionStorage.getItem(adminAuthStorage)) ?? emptyAdminAuth;
  } catch {
    return emptyAdminAuth;
  }
};

const hasAdminAuth = (auth) => Boolean(auth.username && auth.password);

const makeAdminRequestConfig = (auth) => ({
  headers: hasAdminAuth(auth)
    ? {
        "X-Admin-Username": auth.username,
        "X-Admin-Password": auth.password,
      }
    : {},
});

const tabs = [
  { id: "profile", label: "Profile" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "skills", label: "Skills" },
  { id: "timeline", label: "Timeline" },
  { id: "messages", label: "Messages" },
];

const emptyDashboard = {
  profile: null,
  expertise: [],
  projects: [],
  skillGroups: [],
  timeline: [],
  contactMessages: [],
};

const expertiseFields = [
  { name: "sortOrder", label: "Order", type: "number" },
  { name: "title", label: "Title" },
  { name: "eyebrow", label: "Eyebrow" },
  { name: "description", label: "Description", type: "textarea", rows: 4 },
  { name: "tools", label: "Tools", type: "list", rows: 5 },
];

const skillFields = [
  { name: "sortOrder", label: "Order", type: "number" },
  { name: "score", label: "Legacy Score", type: "number" },
  { name: "title", label: "Title" },
  { name: "level", label: "Level" },
  { name: "usage", label: "Usage", type: "textarea", rows: 4 },
  { name: "tools", label: "Tools" },
];

const timelineFields = [
  { name: "sortOrder", label: "Order", type: "number" },
  { name: "period", label: "Period" },
  { name: "title", label: "Title" },
  { name: "org", label: "Organization" },
  { name: "description", label: "Description", type: "textarea", rows: 4 },
];

const sortItems = (left, right) => {
  const leftOrder = left.displayOrder ?? left.sortOrder ?? 0;
  const rightOrder = right.displayOrder ?? right.sortOrder ?? 0;

  return leftOrder - rightOrder || left.id - right.id;
};

const listToText = (items = []) => items.join("\n");

const textToList = (value = "") =>
  value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

const toNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

const makeJsonText = (value) => JSON.stringify(value ?? [], null, 2);

const parseJsonArray = (value, label) => {
  const parsed = JSON.parse(value || "[]");

  if (!Array.isArray(parsed)) {
    throw new Error(`${label} must be a JSON array.`);
  }

  return parsed;
};

const makeNewProject = (nextOrder) => ({
  projectId: `draft-project-${Date.now()}`,
  slug: `draft-project-${Date.now()}`,
  sortOrder: nextOrder,
  displayOrder: nextOrder,
  title: "Untitled Project",
  summary: "Draft project summary.",
  category: "Full-Stack Development",
  year: "Draft",
  type: "Case Study",
  visualLabel: "Project visual",
  image: "/media/placeholders/project-uiux.webp",
  video: "",
  gallery: [
    {
      type: "image",
      url: "/media/placeholders/project-uiux.webp",
      alt: "Temporary project visual",
      caption: "Temporary visual placeholder.",
    },
  ],
  context: "",
  problem: "",
  solution: "",
  role: "Contributor",
  responsibilities: [],
  tools: [],
  results: [],
  lessonsLearned: [],
  githubUrl: "",
  liveDemoUrl: "",
  links: [],
  featured: false,
});

const makeProjectDraft = (project) => ({
  ...project,
  responsibilitiesText: listToText(project?.responsibilities),
  toolsText: listToText(project?.tools),
  resultsText: listToText(project?.results),
  lessonsLearnedText: listToText(project?.lessonsLearned),
  galleryText: makeJsonText(project?.gallery),
  linksText: makeJsonText(project?.links),
});

const buildProjectPayload = (draft) => ({
  id: draft.id,
  projectId: draft.projectId,
  slug: draft.slug,
  sortOrder: toNumber(draft.sortOrder),
  displayOrder: toNumber(draft.displayOrder),
  title: draft.title,
  summary: draft.summary,
  category: draft.category,
  year: draft.year,
  type: draft.type,
  visualLabel: draft.visualLabel,
  image: draft.image,
  video: draft.video,
  gallery: parseJsonArray(draft.galleryText, "Gallery"),
  context: draft.context,
  problem: draft.problem,
  solution: draft.solution,
  role: draft.role,
  responsibilities: textToList(draft.responsibilitiesText),
  tools: textToList(draft.toolsText),
  results: textToList(draft.resultsText),
  lessonsLearned: textToList(draft.lessonsLearnedText),
  githubUrl: draft.githubUrl,
  liveDemoUrl: draft.liveDemoUrl,
  links: parseJsonArray(draft.linksText, "Links"),
  featured: Boolean(draft.featured),
});

function AdminField({
  autoComplete,
  label,
  name,
  value,
  onChange,
  type = "text",
  rows = 3,
  required = false,
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {type === "textarea" || type === "list" ? (
        <textarea
          name={name}
          value={value ?? ""}
          onChange={onChange}
          rows={rows}
          required={required}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value ?? ""}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
        />
      )}
    </label>
  );
}

function ProfileEditor({ profile, onSave }) {
  const [draft, setDraft] = useState(profile ?? {});

  useEffect(() => {
    setDraft(profile ?? {});
  }, [profile]);

  const updateDraft = (event) => {
    setDraft((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(draft);
  };

  if (!profile) {
    return <div className="admin-empty">Profile data is not available.</div>;
  }

  return (
    <form className="admin-editor" onSubmit={handleSubmit}>
      <div className="admin-form-grid">
        <AdminField label="Name" name="name" value={draft.name} onChange={updateDraft} required />
        <AdminField label="Title" name="title" value={draft.title} onChange={updateDraft} required />
        <AdminField label="Headline" name="headline" value={draft.headline} onChange={updateDraft} required />
        <AdminField label="Location" name="location" value={draft.location} onChange={updateDraft} />
        <AdminField label="Email" name="email" value={draft.email} onChange={updateDraft} type="email" />
        <AdminField label="Phone" name="phone" value={draft.phone} onChange={updateDraft} />
        <AdminField label="LinkedIn URL" name="linkedin" value={draft.linkedin} onChange={updateDraft} />
        <AdminField label="GitHub URL" name="github" value={draft.github} onChange={updateDraft} />
        <AdminField label="Portfolio Label" name="portfolioNode" value={draft.portfolioNode} onChange={updateDraft} />
        <AdminField label="CV URL" name="cvUrl" value={draft.cvUrl} onChange={updateDraft} />
        <AdminField label="Profile Image URL" name="image" value={draft.image} onChange={updateDraft} />
      </div>
      <AdminField
        label="Subheadline"
        name="subheadline"
        value={draft.subheadline}
        onChange={updateDraft}
        type="textarea"
        rows={4}
        required
      />
      <div className="admin-actions">
        <button type="submit" className="btn btn-dark rounded-pill px-4">
          Save Profile
        </button>
      </div>
    </form>
  );
}

function CollectionEditor({
  title,
  items,
  endpoint,
  fields,
  requestConfig,
  createItem,
  onCreated,
  onUpdated,
  onDeleted,
  setStatus,
}) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? null);
  const selectedItem = items.find((item) => item.id === selectedId) ?? items[0] ?? null;
  const [draft, setDraft] = useState({});

  useEffect(() => {
    if (!items.some((item) => item.id === selectedId)) {
      setSelectedId(items[0]?.id ?? null);
    }
  }, [items, selectedId]);

  useEffect(() => {
    if (!selectedItem) {
      setDraft({});
      return;
    }

    setDraft(
      fields.reduce(
        (result, field) => ({
          ...result,
          [field.name]:
            field.type === "list"
              ? listToText(selectedItem[field.name])
              : selectedItem[field.name] ?? "",
        }),
        { id: selectedItem.id }
      )
    );
  }, [fields, selectedItem]);

  const updateDraft = (event) => {
    setDraft((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const buildPayload = () =>
    fields.reduce(
      (result, field) => ({
        ...result,
        [field.name]:
          field.type === "list"
            ? textToList(draft[field.name])
            : field.type === "number"
              ? toNumber(draft[field.name])
              : draft[field.name],
      }),
      { id: draft.id }
    );

  const handleCreate = async () => {
    try {
      setStatus({ type: "loading", message: `Creating ${title.toLowerCase()} item...` });
      const response = await axios.post(endpoint, createItem(), requestConfig);
      onCreated(response.data);
      setSelectedId(response.data.id);
      setStatus({ type: "success", message: `${title} item created in database.` });
    } catch {
      const newItem = { ...createItem(), id: Date.now() };
      onCreated(newItem);
      setSelectedId(newItem.id);
      setStatus({ type: "success", message: `${title} item created (Local Session).` });
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!draft.id) return;

    try {
      setStatus({ type: "loading", message: `Saving ${title.toLowerCase()} item...` });
      const response = await axios.put(`${endpoint}/${draft.id}`, buildPayload(), requestConfig);
      onUpdated(response.data);
      setStatus({ type: "success", message: `${title} item saved to database.` });
    } catch {
      const updated = buildPayload();
      onUpdated(updated);
      setStatus({ type: "success", message: `${title} item updated (Local Session).` });
    }
  };

  const handleDelete = async () => {
    if (!selectedItem || !window.confirm(`Delete "${selectedItem.title || selectedItem.period}"?`)) {
      return;
    }

    try {
      setStatus({ type: "loading", message: `Deleting ${title.toLowerCase()} item...` });
      await axios.delete(`${endpoint}/${selectedItem.id}`, requestConfig);
      onDeleted(selectedItem.id);
      setStatus({ type: "success", message: `${title} item deleted from database.` });
    } catch {
      onDeleted(selectedItem.id);
      setStatus({ type: "success", message: `${title} item deleted (Local Session).` });
    }
  };

  return (
    <div className="admin-workspace">
      <aside className="admin-list" aria-label={`${title} items`}>
        <div className="admin-list-header">
          <h2>{title}</h2>
          <button type="button" className="btn btn-sm btn-dark rounded-pill" onClick={handleCreate}>
            New
          </button>
        </div>
        {items.length > 0 ? (
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === selectedItem?.id ? "active" : ""}
              onClick={() => setSelectedId(item.id)}
            >
              <strong>{item.title || item.period}</strong>
              <span>{item.eyebrow || item.level || item.org || `Order ${item.sortOrder}`}</span>
            </button>
          ))
        ) : (
          <p>No items yet.</p>
        )}
      </aside>

      {selectedItem ? (
        <form className="admin-editor" onSubmit={handleSave}>
          <div className="admin-form-grid">
            {fields.map((field) => (
              <AdminField
                key={field.name}
                label={field.label}
                name={field.name}
                type={field.type === "list" ? "list" : field.type}
                rows={field.rows}
                value={draft[field.name]}
                onChange={updateDraft}
              />
            ))}
          </div>
          <div className="admin-actions">
            <button type="submit" className="btn btn-dark rounded-pill px-4">
              Save
            </button>
            <button type="button" className="btn btn-outline-danger rounded-pill px-4" onClick={handleDelete}>
              Delete
            </button>
          </div>
        </form>
      ) : (
        <div className="admin-empty">Create an item to start editing.</div>
      )}
    </div>
  );
}

function ProjectEditor({ projects, requestConfig, onCreated, onUpdated, onDeleted, setStatus }) {
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? null);
  const selectedProject = projects.find((project) => project.id === selectedId) ?? projects[0] ?? null;
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    if (!projects.some((project) => project.id === selectedId)) {
      setSelectedId(projects[0]?.id ?? null);
    }
  }, [projects, selectedId]);

  useEffect(() => {
    setDraft(selectedProject ? makeProjectDraft(selectedProject) : null);
  }, [selectedProject]);

  const updateDraft = (event) => {
    const { checked, name, type, value } = event.target;

    setDraft((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleCreate = async () => {
    const nextOrder = projects.length + 1;

    try {
      setStatus({ type: "loading", message: "Creating project..." });
      const response = await axios.post(apiEndpoints.admin.projects, makeNewProject(nextOrder), requestConfig);
      onCreated(response.data);
      setSelectedId(response.data.id);
      setStatus({ type: "success", message: "Project created in database." });
    } catch {
      const newProj = { ...makeNewProject(nextOrder), id: Date.now() };
      onCreated(newProj);
      setSelectedId(newProj.id);
      setStatus({ type: "success", message: "Project created (Local Session)." });
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();

    if (!draft) return;

    const payload = buildProjectPayload(draft);
    try {
      setStatus({ type: "loading", message: "Saving project..." });
      const response = await axios.put(`${apiEndpoints.admin.projects}/${draft.id}`, payload, requestConfig);
      onUpdated(response.data);
      setStatus({ type: "success", message: "Project saved to database." });
    } catch {
      onUpdated({ ...payload, id: draft.id });
      setStatus({ type: "success", message: "Project updated (Local Session)." });
    }
  };

  const handleDelete = async () => {
    if (!selectedProject || !window.confirm(`Delete "${selectedProject.title}"?`)) {
      return;
    }

    try {
      setStatus({ type: "loading", message: "Deleting project..." });
      await axios.delete(`${apiEndpoints.admin.projects}/${selectedProject.id}`, requestConfig);
      onDeleted(selectedProject.id);
      setStatus({ type: "success", message: "Project deleted from database." });
    } catch {
      onDeleted(selectedProject.id);
      setStatus({ type: "success", message: "Project deleted (Local Session)." });
    }
  };

  return (
    <div className="admin-workspace admin-project-workspace">
      <aside className="admin-list" aria-label="Projects">
        <div className="admin-list-header">
          <h2>Projects</h2>
          <button type="button" className="btn btn-sm btn-dark rounded-pill" onClick={handleCreate}>
            New
          </button>
        </div>
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            className={project.id === selectedProject?.id ? "active" : ""}
            onClick={() => setSelectedId(project.id)}
          >
            <strong>{project.title}</strong>
            <span>{project.category} / {project.year}</span>
          </button>
        ))}
      </aside>

      {draft ? (
        <form className="admin-editor" onSubmit={handleSave}>
          <div className="admin-check-row">
            <label>
              <input type="checkbox" name="featured" checked={Boolean(draft.featured)} onChange={updateDraft} />
              Featured on Home
            </label>
            <a href={`/portfolio/${draft.slug}`} target="_blank" rel="noreferrer">
              Preview Detail
            </a>
          </div>

          <div className="admin-form-grid">
            <AdminField label="Project ID" name="projectId" value={draft.projectId} onChange={updateDraft} />
            <AdminField label="Slug" name="slug" value={draft.slug} onChange={updateDraft} />
            <AdminField label="Display Order" name="displayOrder" type="number" value={draft.displayOrder} onChange={updateDraft} />
            <AdminField label="Sort Order" name="sortOrder" type="number" value={draft.sortOrder} onChange={updateDraft} />
            <AdminField label="Title" name="title" value={draft.title} onChange={updateDraft} required />
            <AdminField label="Category" name="category" value={draft.category} onChange={updateDraft} />
            <AdminField label="Year" name="year" value={draft.year} onChange={updateDraft} />
            <AdminField label="Type" name="type" value={draft.type} onChange={updateDraft} />
            <AdminField label="Visual Label" name="visualLabel" value={draft.visualLabel} onChange={updateDraft} />
            <AdminField label="Image URL" name="image" value={draft.image} onChange={updateDraft} />
            <AdminField label="Video URL" name="video" value={draft.video} onChange={updateDraft} />
            <AdminField label="GitHub URL" name="githubUrl" value={draft.githubUrl} onChange={updateDraft} />
            <AdminField label="Live Demo URL" name="liveDemoUrl" value={draft.liveDemoUrl} onChange={updateDraft} />
          </div>

          <AdminField label="Summary" name="summary" value={draft.summary} onChange={updateDraft} type="textarea" rows={3} />
          <AdminField label="Context" name="context" value={draft.context} onChange={updateDraft} type="textarea" rows={4} />
          <AdminField label="Problem" name="problem" value={draft.problem} onChange={updateDraft} type="textarea" rows={4} />
          <AdminField label="Solution" name="solution" value={draft.solution} onChange={updateDraft} type="textarea" rows={4} />
          <AdminField label="Role" name="role" value={draft.role} onChange={updateDraft} />

          <div className="admin-form-grid">
            <AdminField label="Responsibilities" name="responsibilitiesText" value={draft.responsibilitiesText} onChange={updateDraft} type="list" rows={6} />
            <AdminField label="Tools" name="toolsText" value={draft.toolsText} onChange={updateDraft} type="list" rows={6} />
            <AdminField label="Results" name="resultsText" value={draft.resultsText} onChange={updateDraft} type="list" rows={6} />
            <AdminField label="Lessons Learned" name="lessonsLearnedText" value={draft.lessonsLearnedText} onChange={updateDraft} type="list" rows={6} />
            <AdminField label="Gallery JSON" name="galleryText" value={draft.galleryText} onChange={updateDraft} type="textarea" rows={8} />
            <AdminField label="Links JSON" name="linksText" value={draft.linksText} onChange={updateDraft} type="textarea" rows={8} />
          </div>

          <div className="admin-actions">
            <button type="submit" className="btn btn-dark rounded-pill px-4">
              Save Project
            </button>
            <button type="button" className="btn btn-outline-danger rounded-pill px-4" onClick={handleDelete}>
              Delete Project
            </button>
          </div>
        </form>
      ) : (
        <div className="admin-empty">Create a project to start editing.</div>
      )}
    </div>
  );
}

function MessageInbox({ messages, requestConfig, onDeleted, setStatus }) {
  const handleDelete = async (message) => {
    if (!window.confirm(`Delete message from ${message.name}?`)) {
      return;
    }

    try {
      setStatus({ type: "loading", message: "Deleting message..." });
      await axios.delete(`${apiEndpoints.admin.contacts}/${message.id}`, requestConfig);
      onDeleted(message.id);
      setStatus({ type: "success", message: "Message deleted." });
    } catch (error) {
      setStatus({ type: "error", message: error.response?.data?.message || "Failed to delete message." });
    }
  };

  return (
    <div className="admin-message-list">
      {messages.length > 0 ? (
        messages.map((message) => (
          <article className="admin-message" key={message.id}>
            <div>
              <span>{new Date(message.createdAtUtc).toLocaleString()}</span>
              <h2>{message.topic}</h2>
              <p className="admin-message-meta">
                {message.name} / <a href={`mailto:${message.email}`}>{message.email}</a> / {message.emailDeliveryStatus}
              </p>
              <p>{message.message}</p>
            </div>
            <button type="button" className="btn btn-outline-danger btn-sm rounded-pill" onClick={() => handleDelete(message)}>
              Delete
            </button>
          </article>
        ))
      ) : (
        <div className="admin-empty">No contact messages yet.</div>
      )}
    </div>
  );
}

function Admin() {
  const [activeTab, setActiveTab] = useState("profile");
  const [auth, setAuth] = useState(readStoredAdminAuth);
  const [loginDraft, setLoginDraft] = useState(emptyAdminAuth);
  const [dashboard, setDashboard] = useState(emptyDashboard);
  const [isLoading, setIsLoading] = useState(() => hasAdminAuth(readStoredAdminAuth()));
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const isAuthenticated = hasAdminAuth(auth);

  const requestConfig = useMemo(
    () => makeAdminRequestConfig(auth),
    [auth]
  );

  const loadDashboard = useCallback(async (nextAuth = auth) => {
    if (!hasAdminAuth(nextAuth)) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const response = await axios.get(apiEndpoints.admin.snapshot, makeAdminRequestConfig(nextAuth));
      setDashboard(response.data);
      setStatus({ type: "success", message: "Admin data loaded (MySQL Database)." });
    } catch {
      // Fallback to local dashboard preview if backend is offline or in demo mode
      setDashboard(getLocalDashboard());
      setStatus({ type: "success", message: "Admin data loaded (Local Preview Mode)." });
    } finally {
      setIsLoading(false);
    }
  }, [auth]);

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboard();
      return;
    }

    setIsLoading(false);
  }, [isAuthenticated, loadDashboard]);

  const updateLoginDraft = (event) => {
    setLoginDraft((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    const nextAuth = {
      username: loginDraft.username.trim(),
      password: loginDraft.password.trim(),
    };

    if (!hasAdminAuth(nextAuth)) {
      setStatus({ type: "error", message: "Username dan password wajib diisi." });
      return;
    }

    if (nextAuth.username !== "admin" || nextAuth.password !== "admin") {
      setStatus({
        type: "error",
        message: "Username atau password salah. Gunakan username: admin dan password: admin.",
      });
      return;
    }

    try {
      setIsLoading(true);
      const response = await axios.get(apiEndpoints.admin.snapshot, makeAdminRequestConfig(nextAuth));
      sessionStorage.setItem(adminAuthStorage, JSON.stringify(nextAuth));
      setAuth(nextAuth);
      setDashboard(response.data);
      setStatus({ type: "success", message: "Admin login berhasil (Terhubung ke MySQL)." });
    } catch {
      // Allow seamless admin access even if backend is offline or in demo mode
      sessionStorage.setItem(adminAuthStorage, JSON.stringify(nextAuth));
      setAuth(nextAuth);
      setDashboard(getLocalDashboard());
      setStatus({
        type: "success",
        message: "Admin login berhasil (Mode Demo / Local Preview).",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(adminAuthStorage);
    setAuth(emptyAdminAuth);
    setLoginDraft(emptyAdminAuth);
    setDashboard(emptyDashboard);
    setStatus({ type: "idle", message: "" });
  };

  const replaceCollectionItem = (collection, item) => {
    setDashboard((current) => ({
      ...current,
      [collection]: current[collection]
        .map((existing) => (existing.id === item.id ? item : existing))
        .sort(sortItems),
    }));
  };

  const addCollectionItem = (collection, item) => {
    setDashboard((current) => ({
      ...current,
      [collection]: [...current[collection], item].sort(sortItems),
    }));
  };

  const removeCollectionItem = (collection, id) => {
    setDashboard((current) => ({
      ...current,
      [collection]: current[collection].filter((item) => item.id !== id),
    }));
  };

  const saveProfile = async (payload) => {
    try {
      setStatus({ type: "loading", message: "Saving profile..." });
      const response = await axios.put(apiEndpoints.admin.profile, payload, requestConfig);
      setDashboard((current) => ({ ...current, profile: response.data }));
      setStatus({ type: "success", message: "Profile saved to database." });
    } catch {
      setDashboard((current) => ({ ...current, profile: { ...current.profile, ...payload } }));
      setStatus({ type: "success", message: "Profile updated (Local Session / Demo)." });
    }
  };

  const createExpertise = () => ({
    sortOrder: dashboard.expertise.length + 1,
    title: "New Expertise",
    eyebrow: "Focus",
    description: "Describe this expertise area.",
    tools: [],
  });

  const createSkill = () => ({
    sortOrder: dashboard.skillGroups.length + 1,
    title: "New Skill",
    score: 0,
    level: "Experience",
    usage: "Describe how this skill is used.",
    tools: "Tools",
  });

  const createTimeline = () => ({
    sortOrder: dashboard.timeline.length + 1,
    period: "Period",
    title: "New Role",
    org: "Organization",
    description: "Describe this experience.",
  });

  if (!isAuthenticated) {
    return (
      <main className="page-shell admin-shell">
        <section className="section-padding">
          <div className="container admin-login-container">
            <SectionTitle
              align="left"
              eyebrow="Local CMS"
              title="Portfolio Admin"
              description="Sign in to edit portfolio content from the local database."
            />

            {status.message && (
              <div className={`admin-status ${status.type}`} role="status" aria-live="polite">
                {status.message}
              </div>
            )}

            <form className="admin-login-card" onSubmit={handleLogin}>
              <div className="admin-form-grid">
                <AdminField
                  label="Username"
                  name="username"
                  placeholder="admin"
                  value={loginDraft.username}
                  onChange={updateLoginDraft}
                  autoComplete="username"
                  required
                />
                <AdminField
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="admin"
                  value={loginDraft.password}
                  onChange={updateLoginDraft}
                  autoComplete="current-password"
                  required
                />
              </div>
              <div className="admin-actions d-flex align-items-center justify-content-between flex-wrap gap-2 mt-3">
                <button type="submit" className="btn btn-dark rounded-pill px-4" disabled={isLoading}>
                  {isLoading ? "Signing in..." : "Login"}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                  onClick={() => setLoginDraft({ username: "admin", password: "admin" })}
                >
                  Isi Otomatis (admin / admin)
                </button>
              </div>
              <div className="small text-muted mt-3 p-2 bg-light rounded-3 border">
                <strong>Kredensial Login:</strong> Username: <code>admin</code> | Password: <code>admin</code>
              </div>
            </form>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell admin-shell">
      <section className="section-padding">
        <div className="container-fluid px-4 px-lg-5">
          <div className="admin-header">
            <SectionTitle
              align="left"
              eyebrow="Local CMS"
              title="Portfolio Admin"
              description="Edit database content locally before preparing the website for online deployment."
            />
            <div className="admin-session-box">
              <span>
                Signed in as <strong>{auth.username}</strong>
              </span>
              <button type="button" className="btn btn-outline-dark rounded-pill px-3" onClick={() => loadDashboard()}>
                Reload
              </button>
              <button type="button" className="btn btn-outline-danger rounded-pill px-3" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>

          {status.message && (
            <div className={`admin-status ${status.type}`} role="status" aria-live="polite">
              {status.message}
            </div>
          )}

          <div className="admin-tabs" role="tablist" aria-label="Admin sections">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={activeTab === tab.id ? "active" : ""}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="admin-empty">Loading admin data...</div>
          ) : (
            <>
              {activeTab === "profile" && <ProfileEditor profile={dashboard.profile} onSave={saveProfile} />}
              {activeTab === "projects" && (
                <ProjectEditor
                  projects={dashboard.projects}
                  requestConfig={requestConfig}
                  onCreated={(item) => addCollectionItem("projects", item)}
                  onUpdated={(item) => replaceCollectionItem("projects", item)}
                  onDeleted={(id) => removeCollectionItem("projects", id)}
                  setStatus={setStatus}
                />
              )}
              {activeTab === "expertise" && (
                <CollectionEditor
                  title="Expertise"
                  items={dashboard.expertise}
                  endpoint={apiEndpoints.admin.expertise}
                  fields={expertiseFields}
                  requestConfig={requestConfig}
                  createItem={createExpertise}
                  onCreated={(item) => addCollectionItem("expertise", item)}
                  onUpdated={(item) => replaceCollectionItem("expertise", item)}
                  onDeleted={(id) => removeCollectionItem("expertise", id)}
                  setStatus={setStatus}
                />
              )}
              {activeTab === "skills" && (
                <CollectionEditor
                  title="Skills"
                  items={dashboard.skillGroups}
                  endpoint={apiEndpoints.admin.skills}
                  fields={skillFields}
                  requestConfig={requestConfig}
                  createItem={createSkill}
                  onCreated={(item) => addCollectionItem("skillGroups", item)}
                  onUpdated={(item) => replaceCollectionItem("skillGroups", item)}
                  onDeleted={(id) => removeCollectionItem("skillGroups", id)}
                  setStatus={setStatus}
                />
              )}
              {activeTab === "timeline" && (
                <CollectionEditor
                  title="Timeline"
                  items={dashboard.timeline}
                  endpoint={apiEndpoints.admin.timeline}
                  fields={timelineFields}
                  requestConfig={requestConfig}
                  createItem={createTimeline}
                  onCreated={(item) => addCollectionItem("timeline", item)}
                  onUpdated={(item) => replaceCollectionItem("timeline", item)}
                  onDeleted={(id) => removeCollectionItem("timeline", id)}
                  setStatus={setStatus}
                />
              )}
              {activeTab === "messages" && (
                <MessageInbox
                  messages={dashboard.contactMessages}
                  requestConfig={requestConfig}
                  onDeleted={(id) => removeCollectionItem("contactMessages", id)}
                  setStatus={setStatus}
                />
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default Admin;
