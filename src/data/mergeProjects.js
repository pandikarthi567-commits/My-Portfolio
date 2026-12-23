const imageKey = path => path?.replaceAll("%20", " ");
const unique = values => [...new Set(values.filter(Boolean))];

// Legacy JSX IDs are local to that list. The two Medical Shop portals
// also share a repository, so match their distinct screenshots instead.
export function mergeProjects(current, legacy, descriptions) {
  const remaining = new Map(legacy.map(item => [imageKey(item.image), item]));

  function combine(project, source = {}) {
    const details = project.details ?? descriptions[project.image] ?? {};
    const web = source.webLanguages ?? [];
    const ml = source.mlLanguages ?? [];
    return {
      ...source,
      ...project,
      title: project.title ?? project.name ?? source.title,
      categories: unique([project.category, source.categoryType,
        web.length && "web", ml.length && "ml"]),
      stack: unique([...(project.stack ?? []), ...(details.technologies ?? []), ...web, ...ml]),
      details: {
        domain: details.domain ?? source.domain,
        description: unique([...(details.description ?? []), ...(source.description ?? [])]),
      },
    };
  }

  const result = current.map(project => {
    const key = imageKey(project.image);
    const source = remaining.get(key);
    remaining.delete(key);
    return combine(project, source);
  });
  for (const item of remaining.values()) {
    result.push(combine({ ...item, id: "jsx-" + item.id }, item));
  }
  return result;
}
