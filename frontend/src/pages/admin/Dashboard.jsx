import {
  FiFolder,
  FiCheckSquare,
  FiUsers,
  FiClock,
} from "react-icons/fi";

import { useMemo } from "react";

import AdminLayout from "../../layouts/AdminLayout";

import PageContainer from "../../components/layout/PageContainer";

import StatCard from "../../components/dashboard/StatCard";

import Loader from "../../components/common/Loader";

import useProjects from "../../hooks/useProjects";

import useTasks from "../../hooks/useTasks";

import useMembers from "../../hooks/useMembers";

const AdminDashboard = () => {
  const {
    projects = [],
    loading: projectsLoading,
    error: projectsError,
  } = useProjects();

  const {
    tasks = [],
    loading: tasksLoading,
    error: tasksError,
  } = useTasks();

  const {
    members = [],
    loading: membersLoading,
    error: membersError,
  } = useMembers();

  const loading =
    projectsLoading ||
    tasksLoading ||
    membersLoading;

  // SAFE TASKS
  const safeTasks = Array.isArray(
    tasks
  )
    ? tasks
    : [];

  const completedTasks =
    safeTasks.filter(
      (task) =>
        task?.status ===
        "completed"
    ).length;

  const pendingTasks =
    safeTasks.filter(
      (task) =>
        task?.status !==
        "completed"
    ).length;

  const completedPercentage =
    safeTasks.length > 0
      ? (completedTasks /
          safeTasks.length) *
        100
      : 0;

  const pendingPercentage =
    safeTasks.length > 0
      ? (pendingTasks /
          safeTasks.length) *
        100
      : 0;

  // SHOW LOADER
  if (loading) {
    return (
      <AdminLayout>
        <div
          className="
            flex
            min-h-[70vh]
            items-center
            justify-center
          "
        >
          <Loader />
        </div>
      </AdminLayout>
    );
  }

  // SHOW ERROR
  if (
    projectsError ||
    tasksError ||
    membersError
  ) {
    return (
      <AdminLayout>
        <PageContainer title="Dashboard Error">
          <div
            className="
              rounded-2xl
              border
              border-red-200
              bg-red-50
              p-6
            "
          >
            <h2
              className="
                text-lg
                font-semibold
                text-red-700
              "
            >
              Failed to load dashboard
            </h2>

            <p
              className="
                mt-2
                text-sm
                text-red-600
              "
            >
              {projectsError ||
                tasksError ||
                membersError}
            </p>
          </div>
        </PageContainer>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <PageContainer title="Admin Dashboard">
        {/* STATS */}
        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
          <StatCard
            title="Total Projects"
            value={
              projects.length || 0
            }
            icon={<FiFolder />}
            color="bg-blue-600"
          />

          <StatCard
            title="Total Tasks"
            value={
              safeTasks.length || 0
            }
            icon={
              <FiCheckSquare />
            }
            color="bg-emerald-600"
          />

          <StatCard
            title="Members"
            value={
              members.length || 0
            }
            icon={<FiUsers />}
            color="bg-violet-600"
          />

          <StatCard
            title="Pending Tasks"
            value={pendingTasks}
            icon={<FiClock />}
            color="bg-amber-500"
          />
        </div>

        {/* LOWER SECTION */}
        <div
          className="
            mt-8
            grid
            gap-6
            lg:grid-cols-2
          "
        >
          {/* RECENT PROJECTS */}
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
              Recent Projects
            </h3>

            <div className="mt-5 space-y-4">
              {projects.length ===
              0 ? (
                <p className="text-sm text-slate-500">
                  No projects found
                </p>
              ) : (
                projects
                  .slice(0, 5)
                  .map((project) => (
                    <div
                      key={
                        project.id
                      }
                      className="
                        rounded-xl
                        border
                        border-slate-200
                        p-4
                      "
                    >
                      <h4
                        className="
                          font-medium
                          text-slate-800
                        "
                      >
                        {
                          project.title
                        }
                      </h4>

                      <p
                        className="
                          mt-1
                          text-sm
                          text-slate-500
                        "
                      >
                        {project.description ||
                          "No description"}
                      </p>
                    </div>
                  ))
              )}
            </div>
          </div>

          {/* TASK OVERVIEW */}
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
              Task Overview
            </h3>

            <div className="mt-6 space-y-6">
              {/* COMPLETED */}
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="text-sm text-slate-600">
                    Completed
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {completedTasks}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-200">
                  <div
                    className="
                      h-full
                      rounded-full
                      bg-emerald-500
                    "
                    style={{
                      width: `${completedPercentage}%`,
                    }}
                  />
                </div>
              </div>

              {/* PENDING */}
              <div>
                <div className="mb-2 flex justify-between">
                  <span className="text-sm text-slate-600">
                    Pending
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {pendingTasks}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-slate-200">
                  <div
                    className="
                      h-full
                      rounded-full
                      bg-amber-500
                    "
                    style={{
                      width: `${pendingPercentage}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </AdminLayout>
  );
};

export default AdminDashboard;