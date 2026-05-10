import MemberLayout from "../../layouts/MemberLayout";

import PageContainer from "../../components/layout/PageContainer";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";

import TaskCard from "../../components/tasks/TaskCard";

import useTasks from "../../hooks/useTasks";

const MyTasks = () => {
  const {
    tasks,
    loading,
    error,
    handleUpdateTask,
  } = useTasks();

  const handleStatusChange = (
    taskId,
    status
  ) => {
    handleUpdateTask(taskId, {
      status,
    });
  };

  return (
    <MemberLayout>
      <PageContainer title="My Tasks">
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
          tasks.length === 0 && (
            <EmptyState
              title="No Assigned Tasks"
              description="Tasks assigned to you will appear here."
            />
          )}

        {/* TASKS */}
        {!loading &&
          !error &&
          tasks.length > 0 && (
            <div
              className="
                grid
                gap-6
                md:grid-cols-2
                xl:grid-cols-3
              "
            >
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isAdmin={false}
                  onStatusChange={
                    handleStatusChange
                  }
                />
              ))}
            </div>
          )}
      </PageContainer>
    </MemberLayout>
  );
};

export default MyTasks;