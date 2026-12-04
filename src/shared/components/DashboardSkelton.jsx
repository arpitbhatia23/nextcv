export function DashboardSkeleton() {
  const line = "#EAE8E0";
  const canvas = "#F5F3EC";

  return (
    <div
      className="nextcv-sans min-h-screen px-5 py-8 sm:px-8 md:px-10 lg:px-12"
      style={{ backgroundColor: "#FFFEF9" }}
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial header */}
        <div className="mb-10 border-b pb-8" style={{ borderColor: "#DCD9D0" }}>
          <div className="mb-4 h-3 w-28 animate-pulse" style={{ backgroundColor: line }} />

          <div
            className="mb-4 h-10 w-64 max-w-full animate-pulse sm:h-12"
            style={{ backgroundColor: line }}
          />

          <div className="h-4 w-96 max-w-full animate-pulse" style={{ backgroundColor: line }} />
        </div>

        {/* Dashboard layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {/* Main resume action */}
            <div className="border-b pb-10" style={{ borderColor: "#DCD9D0" }}>
              <div className="flex flex-col gap-5">
                <div className="h-10 w-10 animate-pulse" style={{ backgroundColor: canvas }} />

                <div className="h-3 w-24 animate-pulse" style={{ backgroundColor: line }} />

                <div
                  className="h-7 w-56 max-w-full animate-pulse"
                  style={{ backgroundColor: line }}
                />

                <div className="space-y-3">
                  <div className="h-4 w-full animate-pulse" style={{ backgroundColor: line }} />
                  <div
                    className="h-4 w-4/5 max-w-full animate-pulse"
                    style={{ backgroundColor: line }}
                  />
                </div>

                <div className="mt-2 h-11 w-40 animate-pulse" style={{ backgroundColor: canvas }} />
              </div>
            </div>

            {/* Three-step workflow */}
            <div>
              <div className="mb-6 h-3 w-32 animate-pulse" style={{ backgroundColor: line }} />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="border-t pt-5" style={{ borderColor: "#DCD9D0" }}>
                    <div
                      className="mb-5 h-9 w-9 animate-pulse"
                      style={{ backgroundColor: canvas }}
                    />

                    <div
                      className="mb-3 h-4 w-24 max-w-full animate-pulse"
                      style={{ backgroundColor: line }}
                    />

                    <div className="space-y-2">
                      <div className="h-3 w-full animate-pulse" style={{ backgroundColor: line }} />
                      <div
                        className="h-3 w-4/5 max-w-full animate-pulse"
                        style={{ backgroundColor: line }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar content */}
          <aside className="space-y-8 lg:col-span-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="border-t pt-5"
                style={{
                  borderColor: "#DCD9D0",
                  minHeight: i === 0 ? "180px" : "120px",
                }}
              >
                <div className="mb-4 h-3 w-28 animate-pulse" style={{ backgroundColor: line }} />

                <div
                  className="mb-3 h-5 w-3/4 max-w-full animate-pulse"
                  style={{ backgroundColor: line }}
                />

                <div className="space-y-2">
                  <div className="h-3 w-full animate-pulse" style={{ backgroundColor: line }} />
                  <div
                    className="h-3 w-2/3 max-w-full animate-pulse"
                    style={{ backgroundColor: line }}
                  />
                </div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </div>
  );
}
