import AdminLayout from "../../layouts/AdminLayout";

import PageContainer from "../../components/layout/PageContainer";

import Loader from "../../components/common/Loader";

import useMembers from "../../hooks/useMembers";

const Members = () => {
  const {
    members,
    loading,
    error,
  } = useMembers();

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

  if (error) {
    return (
      <AdminLayout>
        <PageContainer title="Members">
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
              Failed to load members
            </h2>

            <p
              className="
                mt-2
                text-sm
                text-red-600
              "
            >
              {error}
            </p>
          </div>
        </PageContainer>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <PageContainer title="Members">
        {/* HEADER */}
        <div className="mb-8">
          <h1
            className="
              text-3xl
              font-bold
              text-slate-800
            "
          >
            Team Members
          </h1>

          <p
            className="
              mt-2
              text-slate-500
            "
          >
            Manage and monitor
            assigned members
          </p>
        </div>

        {/* MEMBERS GRID */}
        <div
          className="
            grid
            gap-6
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {members.length === 0 ? (
            <div
              className="
                rounded-2xl
                bg-white
                p-6
                shadow-sm
              "
            >
              <p className="text-slate-500">
                No members found
              </p>
            </div>
          ) : (
            members.map((member) => (
              <div
                key={member.id}
                className="
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  p-6
                  shadow-sm
                  transition-all
                  hover:shadow-md
                "
              >
                {/* NAME */}
                <h2
                  className="
                    text-xl
                    font-semibold
                    text-slate-800
                  "
                >
                  {member.name}
                </h2>

                {/* EMAIL */}
                <p
                  className="
                    mt-2
                    text-sm
                    text-slate-500
                  "
                >
                  {member.email}
                </p>

                {/* ROLE */}
                <div className="mt-5">
                  <span
                    className="
                      rounded-full
                      bg-blue-100
                      px-3
                      py-1
                      text-xs
                      font-medium
                      text-blue-700
                    "
                  >
                    {member.role}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </PageContainer>
    </AdminLayout>
  );
};

export default Members;