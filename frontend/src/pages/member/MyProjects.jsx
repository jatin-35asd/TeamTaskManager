import MemberLayout from "../../layouts/MemberLayout";

import PageContainer from "../../components/layout/PageContainer";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";

import ProjectCard from "../../components/projects/ProjectCard";

import useProjects from "../../hooks/useProjects";

const MyProjects = () => {
  const {
    projects,
    loading,
    error,
  } = useProjects();

  return (
    <MemberLayout>
      <PageContainer title="My Projects">
        {/* LOADING */}
        {loading && <Loader />}

        {/* ERROR */}
        {!loading && error && (
          <ErrorState
            message={error}
          />
        )}

        {/* EMPTY */}
        {!loading &&
          !error &&
          projects.length === 0 && (
            <EmptyState
              title="No Assigned Projects"
              description="Projects assigned to you will appear here."
            />
          )}

        {/* PROJECTS */}
        {!loading &&
          !error &&
          projects.length > 0 && (
            <div
              className="
                grid
                gap-6
                md:grid-cols-2
                xl:grid-cols-3
              "
            >
              {projects.map(
                (project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isAdmin={false}
                  />
                )
              )}
            </div>
          )}
      </PageContainer>
    </MemberLayout>
  );
};

export default MyProjects;