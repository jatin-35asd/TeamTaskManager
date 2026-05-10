import {
  FiFolder,
  FiCheckSquare,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";

import MemberLayout from "../../layouts/MemberLayout";

import PageContainer from "../../components/layout/PageContainer";

import StatCard from "../../components/dashboard/StatCard";

import Loader from "../../components/common/Loader";

import useProjects from "../../hooks/useProjects";

import useTasks from "../../hooks/useTasks";

const MemberDashboard = () => {
  const {
    projects,
    loading:
      projectsLoading,
  } = useProjects();

  const {
    tasks,
    loading: tasksLoading,
  } = useTasks();

  const loading =
    projectsLoading ||
    tasksLoading;

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "completed"
    ).length;

  const inProgressTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "in-progress"
    ).length;

  if (loading) {
    return (
      <MemberLayout>
        <Loader />
      </MemberLayout>
    );
  }

  return (
    <MemberLayout>
      <PageContainer title="My Dashboard">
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
            title="Assigned Projects"
            value={
              projects.length
            }
            icon={<FiFolder />}
            color="bg-blue-600"
          />

          <StatCard
            title="Assigned Tasks"
            value={tasks.length}
            icon={
              <FiCheckSquare />
            }
            color="bg-violet-600"
          />

          <StatCard
            title="Completed"
            value={
              completedTasks
            }
            icon={
              <FiCheckCircle />
            }
            color="bg-emerald-600"
          />

          <StatCard
            title="In Progress"
            value={
              inProgressTasks
            }
            icon={<FiClock />}
            color="bg-amber-500"
          />
        </div>

        {/* TASKS */}
        <div
          className="
            mt-8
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
            Recent Tasks
          </h3>

          <div className="mt-5 space-y-4">
            {tasks
              .slice(0, 5)
              .map((task) => (
                <div
                  key={task.id}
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
                    {task.title}
                  </h4>

                  <p
                    className="
                      mt-1
                      text-sm
                      text-slate-500
                    "
                  >
                    {
                      task.description
                    }
                  </p>
                </div>
              ))}
          </div>
        </div>
      </PageContainer>
    </MemberLayout>
  );
};

export default MemberDashboard;