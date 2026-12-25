import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, RefreshCw, Star } from "lucide-react";
import AnimatedText from "./AnimatedText";
import GithubIcon from "./GithubIcon";

const GITHUB_USER = "rht-kr";
const PROFILE_URL = `https://api.github.com/users/${GITHUB_USER}`;
const REPOSITORIES_URL = `${PROFILE_URL}/repos?sort=updated&per_page=100&type=owner`;

const readGitHubResponse = async (response) => {
    const body = await response.text();
    let data;
    try {
        data = JSON.parse(body);
    } catch {
        throw new Error("GitHub returned an unreadable response.");
    }

    if (!response.ok) {
        throw new Error(data.message || `GitHub returned HTTP ${response.status}.`);
    }
    return data;
};

const safeRepositoryUrl = (value) => {
    try {
        const url = new URL(value);
        return url.protocol === "https:" && url.hostname === "github.com" ? url.href : "";
    } catch {
        return "";
    }
};

const formatUpdatedAt = (value) => {
    const updatedAt = Date.parse(value);
    if (!Number.isFinite(updatedAt)) return "";
    const days = Math.floor((Date.now() - updatedAt) / 86_400_000);
    const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
    if (days < 1) return "Updated today";
    return `Updated ${relative.format(-days, "day")}`;
};

const GitHubSection = () => {
    const [profile, setProfile] = useState(null);
    const [repositories, setRepositories] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [attempt, setAttempt] = useState(0);
    const languageCounts = repositories.reduce((counts, repository) => {
        if (typeof repository.language === "string" && repository.language.trim()) {
            counts[repository.language] = (counts[repository.language] || 0) + 1;
        }
        return counts;
    }, {});
    const popularLanguages = Object.entries(languageCounts)
        .sort((first, second) => second[1] - first[1])
        .slice(0, 6);

    useEffect(() => {
        const controller = new AbortController();
        const loadGitHubData = async () => {
            setLoading(true);
            setError("");

            try {
                const [profileResponse, repositoriesResponse] = await Promise.all([
                    fetch(PROFILE_URL, {
                        signal: controller.signal,
                        headers: { Accept: "application/vnd.github+json" },
                    }),
                    fetch(REPOSITORIES_URL, {
                        signal: controller.signal,
                        headers: { Accept: "application/vnd.github+json" },
                    }),
                ]);
                const [profileData, repositoriesData] = await Promise.all([
                    readGitHubResponse(profileResponse),
                    readGitHubResponse(repositoriesResponse),
                ]);
                if (typeof profileData.login !== "string" || !Array.isArray(repositoriesData)) {
                    throw new Error("GitHub returned an unexpected profile or repository response.");
                }

                setProfile(profileData);
                setRepositories(repositoriesData);
            } catch (loadError) {
                if (loadError.name === "AbortError") return;
                setError(loadError.message || "GitHub data could not be loaded.");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        };

        loadGitHubData();
        return () => controller.abort();
    }, [attempt]);

    return (
        <section className="section" id="github">
            <div className="container">
                <div className="section-heading github-section-heading">
                    <span className="eyebrow">GitHub profile</span>
                    <h2 className="github-heading-title">GitHub Activity</h2>
                    <p className="github-heading-summary">
                        Open source, straight from the source. Live profile and public repository details loaded directly from GitHub.
                    </p>
                </div>

                {loading && <p className="github-status" role="status">Loading public GitHub data…</p>}
                {!loading && error && (
                    <div className="github-error" role="status">
                        <p>GitHub data is temporarily unavailable: {error}</p>
                        <div className="project-links">
                            <a className="button" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">
                                <GithubIcon size={15} /> Open GitHub
                            </a>
                            <button className="button" type="button" onClick={() => setAttempt((value) => value + 1)}>
                                <RefreshCw size={15} /> Try again
                            </button>
                        </div>
                    </div>
                )}

                {!loading && !error && profile && (
                    <>
                        <article className="github-profile holographic-panel">
                            {typeof profile.avatar_url === "string" && profile.avatar_url.startsWith("https://avatars.githubusercontent.com/") && (
                                <img src={profile.avatar_url} alt={`${profile.login} GitHub avatar`} loading="lazy" decoding="async" />
                            )}
                            <div className="github-profile__identity">
                                <span className="eyebrow">GitHub Profile</span>
                                <h3>{profile.name || profile.login}</h3>
                                <p>{profile.bio || "No bio has been added to this GitHub profile."}</p>
                            </div>
                            <div className="github-profile__stats" aria-label="Public GitHub profile counts">
                                {Number.isFinite(profile.public_repos) && (
                                    <span><strong>{profile.public_repos}</strong> public repositories</span>
                                )}
                                {Number.isFinite(profile.followers) && (
                                    <span><strong>{profile.followers}</strong> followers</span>
                                )}
                            </div>
                            <a className="button primary" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer">
                                <GithubIcon size={16} /> View GitHub Profile <ExternalLink size={14} />
                            </a>
                        </article>

                        {repositories.length > 0 ? (
                            <>
                                {popularLanguages.length > 0 && (
                                    <section className="github-languages" aria-label="Programming languages in recent repositories">
                                        <div>
                                            <span className="eyebrow">Repository languages</span>
                                            <p>Language labels from the latest {repositories.length} public repositories returned by GitHub.</p>
                                        </div>
                                        <div className="github-languages__list">
                                            {popularLanguages.map(([language, count]) => (
                                                <span className="tag" key={language}>{language}<strong>{count}</strong></span>
                                            ))}
                                        </div>
                                    </section>
                                )}
                                <div className="github-grid">
                                {repositories.slice(0, 6).map((repository) => {
                                    const repositoryUrl = safeRepositoryUrl(repository.html_url);
                                    if (!repositoryUrl || typeof repository.name !== "string") return null;

                                    return (
                                        <article className="github-repository" key={repository.id}>
                                            <div className="github-repository__heading">
                                                <span className="github-repository__icon"><GithubIcon size={19} /></span>
                                                <div className="github-repository__identity">
                                                    <span className="github-repository__owner">{repository.owner?.login || GITHUB_USER} /</span>
                                                    <h3><a href={repositoryUrl} target="_blank" rel="noopener noreferrer">{repository.name}</a></h3>
                                                </div>
                                            </div>
                                            <p>{repository.description || "A public repository from Rohit’s GitHub profile."}</p>
                                            <div className="github-repository__meta">
                                                {repository.language && <span className="github-repository__language"><i />{repository.language}</span>}
                                                {Number.isFinite(repository.stargazers_count) && (
                                                    <span><Star size={14} /> {repository.stargazers_count}</span>
                                                )}
                                                <span className="github-repository__updated">{formatUpdatedAt(repository.updated_at)}</span>
                                            </div>
                                            <a className="github-repository__open" href={repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${repository.name} on GitHub`}>
                                                Open repository <ArrowUpRight size={16} />
                                            </a>
                                        </article>
                                    );
                                })}
                                </div>
                            </>
                        ) : (
                            <p className="github-status">No public repositories were returned by GitHub.</p>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default GitHubSection;
