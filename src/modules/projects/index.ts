export { ProjectHero } from "./components/ProjectHero";
export { ProjectFilters, type ProjectFilterValues } from "./components/ProjectFilters";
export { ProjectGrid } from "./components/ProjectGrid";
export { ProjectCard } from "./components/ProjectCard";
export { ProjectDetails } from "./components/ProjectDetails";
export { ProjectSpecifications, ProjectGallery } from "./components/ProjectSpecsAndGallery";
export { ProjectLocation, ProjectCTA } from "./components/ProjectLocationAndCTA";
export { getProjects, getProjectBySlug } from "./services/projects.service";
export type {
  ProjectItem,
  ProjectType,
  ProjectStatus,
  ProjectSpecification,
  ProjectGalleryItem,
} from "./types/project.types";
