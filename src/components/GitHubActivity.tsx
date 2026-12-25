import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Users, Star, GitFork, ExternalLink, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

interface GitHubStats {
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  totalForks: number;
  topLanguages: { name: string; count: number; percent: number; color: string }[];
}

const LANGUAGE_COLORS: Record<string, string> = {
  Dart: '#00B4AB',
  Java: '#b07219',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  PHP: '#4F5D95',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C#': '#178600',
  'C++': '#f34b7d',
};

export function GitHubActivity() {
  const githubUrlParts = personalInfo.socialLinks.github.split('/').filter(Boolean);
  const username = githubUrlParts[githubUrlParts.length - 1] || 'hamze-ibraheem';

  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
        ]);

        if (!userRes.ok) throw new Error('GitHub user API error');
        const userData = await userRes.json();
        const reposData = reposRes.ok ? await reposRes.json() : [];

        const repos = Array.isArray(reposData) ? reposData : [];
        let totalStars = 0;
        let totalForks = 0;
        const langCounts: Record<string, number> = {};

        for (const repo of repos) {
          totalStars += repo.stargazers_count || 0;
          totalForks += repo.forks_count || 0;
          if (repo.language) {
            langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
          }
        }

        const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
        const topLanguages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            count,
            percent: Math.round((count / totalLangRepos) * 100),
            color: LANGUAGE_COLORS[name] || '#3b82f6',
          }));

        if (!cancelled) {
          setStats({
            publicRepos: userData.public_repos ?? 0,
            followers: userData.followers ?? 0,
            following: userData.following ?? 0,
            totalStars,
            totalForks,
            topLanguages,
          });
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }

    fetchGitHubData();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="mt-8 bg-bg-card rounded-2xl p-8 border border-border-app relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#3fb950] shadow-[0_0_10px_rgba(63,185,80,0.5)]"></span>
          GitHub Activity
        </h3>
        <a
          href={personalInfo.socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] uppercase tracking-widest font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors"
        >
          @{username} <ExternalLink size={12} />
        </a>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 rounded-xl bg-white/5 border border-border-app" />
          ))}
        </div>
      ) : error || !stats ? (
        <div className="text-center py-6 px-4 rounded-xl bg-black/30 border border-border-app mb-6">
          <p className="text-sm text-text-muted mb-3">
            Live GitHub API stats are temporarily unavailable.
          </p>
          <a
            href={personalInfo.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 hover:text-blue-300"
          >
            View GitHub Profile <ExternalLink size={14} />
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Stats Cards */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-black/40 border border-border-hover flex flex-col justify-between">
              <BookOpen size={18} className="text-blue-400 mb-3" />
              <div className="text-2xl font-bold text-text-strong">{stats.publicRepos}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">
                Repositories
              </div>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-border-hover flex flex-col justify-between">
              <Users size={18} className="text-cyan-400 mb-3" />
              <div className="text-2xl font-bold text-text-strong">{stats.followers}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">
                Followers
              </div>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-border-hover flex flex-col justify-between">
              <Star size={18} className="text-amber-400 mb-3" />
              <div className="text-2xl font-bold text-text-strong">{stats.totalStars}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">
                Stars
              </div>
            </div>
            <div className="p-4 rounded-xl bg-black/40 border border-border-hover flex flex-col justify-between">
              <GitFork size={18} className="text-emerald-400 mb-3" />
              <div className="text-2xl font-bold text-text-strong">{stats.totalForks}</div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-1">
                Forks
              </div>
            </div>
          </div>

          {/* Top Languages Card */}
          <div className="lg:col-span-5 p-5 rounded-xl bg-black/40 border border-border-hover">
            <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-4 flex items-center gap-2">
              <Code2 size={14} className="text-blue-400" /> Top Languages
            </h4>
            {stats.topLanguages.length > 0 ? (
              <div className="space-y-2.5">
                {stats.topLanguages.map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-text-secondary font-medium flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        {lang.name}
                      </span>
                      <span className="text-slate-500 font-mono">{lang.percent}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">No language data available.</p>
            )}
          </div>
        </div>
      )}

      {/* GitHub Contribution Graph */}
      {!chartFailed && (
        <div className="mt-8 pt-8 border-t border-border-app">
          <h4 className="text-xs text-slate-500 font-medium mb-4 text-center">
            Contributions Graph
          </h4>
          <div className="w-full overflow-x-auto pb-2 flex justify-start md:justify-center">
            <img
              src={`https://ghchart.rshah.org/3b82f6/${username}`}
              alt="GitHub Contributions"
              onError={() => setChartFailed(true)}
              className="min-w-[700px] h-auto opacity-85 hover:opacity-100 transition-opacity invert-[.05]"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-4 justify-center md:hidden">
            <p className="text-xs text-slate-500">Scroll horizontally to view more</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
