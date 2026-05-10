import { useState } from "react";

import AdminLayout from "../../layouts/AdminLayout";

import PageContainer from "../../components/layout/PageContainer";

import Loader from "../../components/common/Loader";

import EmptyState from "../../components/common/EmptyState";

import ErrorState from "../../components/common/ErrorState";

import ProjectCard from "../../components/projects/ProjectCard";

import CreateProjectModal from "../../components/projects/CreateProjectModal";

import useProjects from "../../hooks/useProjects";

import useMembers from "../../hooks/useMembers";

const Projects = () => {
  // PROJECTS
  const {
    projects = [],
    loading,
    error,
    fetchProjects,
    handleCreateProject,
    handleDeleteProject,
  } = useProjects();

  // MEMBERS
  const {
    members = [],
  } = useMembers();

  const [modalOpen, setModalOpen] =
    useState(false);

  return (
    <AdminLayout>
      <PageContainer title="Projects">
        {/* HEADER */}
        <div className="mb-6 flex justify-end">
          <button
            onClick={() =>
              setModalOpen(true)
            }
            className="
              rounded-xl
              bg-blue-600
              px-5
              py-3
              text-sm
              font-medium
              text-white
              transition
              hover:bg-blue-700
            "
          >
            Create Project
          </button>
        </div>

        {/* LOADING */}
        {loading && (
          <div
            className="
              flex
              min-h-[300px]
              items-center
              justify-center
            "
          >
            <Loader />
          </div>
        )}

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
              title="No Projects Found"
              description="Create your first project to get started."
            />
          )}

        {/* PROJECTS GRID */}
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
                    members={members}
                    onDelete={
                      handleDeleteProject
                    }
                    onRefresh={
                      fetchProjects
                    }
                  />
                )
              )}
            </div>
          )}

        {/* MODAL */}
        <CreateProjectModal
          open={modalOpen}
          onClose={() =>
            setModalOpen(false)
          }
          onCreate={
            handleCreateProject
          }
        />
      </PageContainer>
    </AdminLayout>
  );
};

export default Projects;