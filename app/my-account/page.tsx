import { auth, signOut } from "@/auth";
import { theme } from "@/components/Styles";
import { redirect } from "next/navigation";
import { FiLogOut, FiUser, FiMail, FiEdit2 } from "react-icons/fi";

export default async function ProfilePage() {
    // Pure hard-coded user data
    const session = await auth();

    if (!session) {
        redirect("/auth/signin")
    }

    const user = {
        name: session?.user?.name || "User",
        email: session?.user?.email || "NO email provided",
        picture: session?.user?.image || ""
    };
    const mockUser = {
        name: "Mboko Emmanuel",
        email: "mbokoe93@gmail.com",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
    };
    return (
        <main className="min-h-screen bg-slate-50 text-[#121358] flex flex-col items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-md bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">

                {/* Header Segment */}
                <div className="text-center">
                    <h1 className="text-xl font-bold tracking-tight">Student Profile</h1>
                    <p className="text-xs text-slate-400 mt-1">Manage your Campus Link account settings</p>
                </div>

                {/* Profile Picture Frame */}
                <div className="flex flex-col items-center space-y-2">
                    <div className="relative">
                        <img
                            src={user.picture}
                            alt="Profile avatar"
                            className="w-24 h-24 rounded-full object-cover border-2 shadow-sm"
                            style={{ borderColor: theme.secondaryColor }}
                        />
                    </div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Profile Picture</span>
                </div>

                {/* Server Action Form Wrapper */}
                <form className="space-y-4">

                    {/* Read-Only Email Block */}
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                            Email Address
                        </label>
                        <div className="flex items-center gap-3 w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50 text-slate-500 cursor-not-allowed">
                            <FiMail className="text-slate-400 flex-shrink-0" />
                            <span className="truncate">{user.email}</span>
                        </div>
                    </div>

                    {/* Editable Name Input */}
                    <div>
                        <label htmlFor="username" className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                            Full Name
                        </label>
                        <div className="relative rounded-xl shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                <FiUser className="text-sm" />
                            </div>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                defaultValue={user.name}
                                placeholder="Enter your name"
                                required
                                className="w-full pl-9 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-100 bg-white text-slate-900 transition-shadow"
                            />
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-300">
                                <FiEdit2 className="text-xs" />
                            </div>
                        </div>
                    </div>

                    {/* Update Action Button */}
                    <button
                        type="submit"
                        className="w-full mt-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-white shadow transition-all hover:brightness-110 active:scale-[0.99] focus:outline-none"
                        style={{ backgroundColor: theme.primaryColor }}
                    >
                        Save Profile Changes
                    </button>
                </form>

                <hr className="border-slate-100" />

                {/* Log Out Execution Interface */}

                <form
                    action={async () => {
                        "use server"
                        await signOut()
                    }}
                >
                    <button
                        type="submit"
                        className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold border-2 border-red-200 bg-red-50/20 text-red-600 flex items-center justify-center gap-2 transition-colors hover:bg-red-50 focus:outline-none"
                    >
                        <FiLogOut />
                        <span>Log Out</span>
                    </button>
                </form>

            </div>
        </main>
    );
}
