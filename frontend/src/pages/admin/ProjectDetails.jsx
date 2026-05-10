import { useState } from "react";

import { useParams } from "react-router-dom";

import toast from "react-hot-toast";

import AdminLayout from "../../layouts/AdminLayout";

import PageContainer from "../../components/layout/PageContainer";

import Loader from "../../components/common/Loader";

import ErrorState from "../../components/common/ErrorState";

import ProjectProgress from "../../components/projects/ProjectProgress";

import TaskCard from "../../components/tasks/TaskCard";

import MemberCard from "../../components/members/MemberCard";

import AssignMemberModal from "../../components/members/AssignMemberModal";

import useProjects from "../../hooks/useProjects";

import useTasks from "../../hooks/useTasks";

import useMembers from "../../hooks/useMembers";

import {
  assignMember,
  removeMember,
} from "../../api/userApi";

const ProjectDetails = () => {
  const { id } = useParams();

  const projectId = Number(id);

  const [modalOpen,
    setModalOpen] =
    useState(false);

  const {
    projects,
    loading,
    error,
  } = useProjects();

  const {
    tasks,
  } = useTasks();

  const {
    members,
  } = useMembers();

  const project =
    projects.find(
      (p) => p.id === projectId
    );

  const projectTasks =
    tasks.filter(
      (task) =>
        task.project_id ===
        projectId
    );

  const completedTasks =
    projectTasks.filter(
      (task) =>
        task.status ===
        "completed"
    ).length;

  const handleAssignMember =
    async (userId) => {
      try {
        await assignMember(
          projectId,
          userId
        );

        toast.success(
          "Member assigned"
        );
      } catch (err) {
        toast.error(
          "Assignment failed"
        );
      }
    };

  const handleRemoveMember =
    async (memberId) => {
      try {
        await removeMember(
          projectId,
          memberId
        );

        toast.success(
          "Member removed"
        );
      } catch (err) {
        toast.error(
          "Removal failed"
        );
      }
    };

  if (loading) {
    return (
      <AdminLayout>
        <Loader />
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout>
        <ErrorState
          message={error}
        />
      </AdminLayout>
    );
  }

  if (!project) {
    return (
      <AdminLayout>
        <ErrorState message="Project not found" />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <PageContainer
        title={project.title}
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {/* LEFT */}
          <div className="space-y-6 lg:col-span-2">
            {/* DESCRIPTION */}
            <div
              className="
                rounded-2xl
                bg-white
                p-6
                shadow-sm
              "
            >
              <h3
                className="
                  text-lg
                  font-semibold
                  text-slate-800
                "
              >
                Description
              </h3>

              <p className="mt-3 text-slate-600">
                {
                  project.description
                }
              </p>
            </div>

            {/* PROGRESS */}
            <div
              className="
                rounded-2xl
                bg-white
                p-6
                shadow-sm
              "
            >
              <ProjectProgress
                completed={
                  completedTasks
                }
                total={
                  projectTasks.length
                }
              />
            </div>

            {/* TASKS */}
            <div
              className="
                rounded-2xl
                bg-white
                p-6
                shadow-sm
              "
            >
              <h3
                className="
                  mb-5
                  text-lg
                  font-semibold
                  text-slate-800
                "
              >
                Project Tasks
              </h3>

              <div className="space-y-4">
                {projectTasks.map(
                  (task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      isAdmin={true}
                    />
                  )
                )}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* MEMBERS */}
            <div
              className="
                rounded-2xl
                bg-white
                p-6
                shadow-sm
              "
            >
              <div className="mb-5 flex items-center justify-between">
                <h3
                  className="
                    text-lg
                    font-semibold
                    text-slate-800
                  "
                >
                  Members
                </h3>

                <button
                  onClick={() =>
                    setModalOpen(
                      true
                    )
                  }
                  className="
                    rounded-lg
                    bg-blue-600
                    px-4
                    py-2
                    text-sm
                    font-medium
                    text-white
                  "
                >
                  Assign
                </button>
              </div>

              <div className="space-y-4">
                {members.map(
                  (member) => (
                    <MemberCard
                      key={
                        member.id
                      }
                      member={
                        member
                      }
                      removable={
                        true
                      }
                      onRemove={
                        handleRemoveMember
                      }
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MODAL */}
        <AssignMemberModal
          open={modalOpen}
          onClose={() =>
            setModalOpen(false)
          }
          members={members}
          onAssign={
            handleAssignMember
          }
        />
      </PageContainer>
    </AdminLayout>
  );
};

export default ProjectDetails;