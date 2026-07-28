import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout({
    children,
    showSearch = true,
}) {
    return (
        <div className="min-h-screen bg-[#F7F8FF] flex">

            <Sidebar />

            <div className="flex-1 flex flex-col min-h-screen">

                <div className="flex-1 flex flex-col bg-[#F7F8FF]">

                    <Navbar showSearch={showSearch} />

                    <main className="px-9 pb-9">

                        {children}

                    </main>

                </div>

            </div>

        </div>
    );
}

export default MainLayout;