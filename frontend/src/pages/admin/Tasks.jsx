import { useState } from "react";
import { useMemo } from "react";

import AdminLayout from "../../layouts/AdminLayout";

import PageContainer from "../../components/layout/PageContainer";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import ErrorState from "../../components/common/ErrorState";

import SearchBar from "../../components/common/SearchBar";

import TaskCard from "../../components/tasks/TaskCard";

import CreateTaskModal from "../../components/tasks/CreateTaskModal";

import useTasks from "../../hooks/useTasks";

import useProjects from "../../hooks/useProjects";

import useMembers from "../../hooks/useMembers";



const Tasks = () => {
  const {
    tasks,
    loading,
    error,
    handleCreateTask,
    handleDeleteTask,
  } = useTasks();

  const { projects } =
  useProjects();

const { members } =
  useMembers();

  const [search, setSearch] =
  useState("");

  const [statusFilter,
    setStatusFilter] =
    useState("all");  

  const filteredTasks =
  useMemo(() => {
    return tasks.filter(
      (task) => {
        const matchesSearch =
          task.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesStatus =
          statusFilter ===
            "all" ||
          task.status ===
            statusFilter;

        return (
          matchesSearch &&
          matchesStatus
        );
      }
    );
  }, [
    tasks,
    search,
    statusFilter,
  ]);

  const [modalOpen, setModalOpen] =
    useState(false);

  return (
    <AdminLayout>
      <PageContainer title="Tasks">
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
              hover:bg-blue-700
            "
          >
            Create Task
          </button>
        </div>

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
              title="No Tasks Found"
              description="Create your first task."
            />
          )}

          <div
          className="
            mb-6
            flex
            flex-col
            gap-4
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <SearchBar
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="Search tasks..."
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="
              rounded-xl
              border
              border-slate-300
              bg-white
              px-4
              py-3
              text-sm
            "
          >
            <option value="all">
              All Status
            </option>

            <option value="todo">
              Todo
            </option>

            <option value="in-progress">
              In Progress
            </option>

            <option value="completed">
              Completed
            </option>
          </select>
        </div>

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
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isAdmin={true}
                  onDelete={
                    handleDeleteTask
                  }
                />
              ))}
            </div>
          )}

        {/* MODAL */}
        <CreateTaskModal
          open={modalOpen}
          onClose={() =>
            setModalOpen(false)
          }
          onCreate={
            handleCreateTask
          }
          projects={projects}
          members={members}
        />
      </PageContainer>
    </AdminLayout>
  );
};

export default Tasks;