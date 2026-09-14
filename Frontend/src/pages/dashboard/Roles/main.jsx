import { useState } from "react";

// គំរូទិន្នន័យ Permissions តាមស្តង់ដារ M3 Group
const initialPermissions = {
  "User Management": [
    { id: 1, name: "view_users", label: "View All Users", enabled: true },
    { id: 2, name: "create_users", label: "Create Users", enabled: false },
    { id: 3, name: "edit_users", label: "Edit Users", enabled: true },
    { id: 4, name: "delete_users", label: "Delete Users", enabled: false }
  ],
  "Ticket Support": [
    { id: 5, name: "view_tickets", label: "View All Tickets", enabled: true },
    { id: 6, name: "assign_tickets", label: "Assign Tickets", enabled: false },
    { id: 7, name: "edit_tickets", label: "Edit Tickets", enabled: false },
    { id: 8, name: "view_logs", label: "View System Logs", enabled: false }
  ],
  "Reports": [
    { id: 9, name: "view_reports", label: "View All Reports", enabled: true },
    { id: 10, name: "export_reports", label: "Export Reports", enabled: true }
  ]
};

export default function RoleDetail() {
  const [permissionGroups, setPermissionGroups] = useState(initialPermissions);
  const [isSaving, setIsSaving] = useState(false);

  // មុខងារគ្រវាត់ Switch On/Off
  const handleToggle = (groupName, id) => {
    setPermissionGroups(prev => ({
      ...prev,
      [groupName]: prev[groupName].map(p => p.id === id ? { ...p, enabled: !p.enabled } : p)
    }));
  };

  // មុខងារ Grant All សម្រាប់ Group នីមួយៗ
  const handleGrantAll = (groupName) => {
    setPermissionGroups(prev => ({
      ...prev,
      [groupName]: prev[groupName].map(p => ({ ...p, enabled: true }))
    }));
  };

  // មុខងារ Revoke All សម្រាប់ Group នីមួយៗ
  const handleRevokeAll = (groupName) => {
    setPermissionGroups(prev => ({
      ...prev,
      [groupName]: prev[groupName].map(p => ({ ...p, enabled: false }))
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("រក្សាទុកតាមប្រព័ន្ធ Laravel API រួចរាល់!");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F9] text-[#1A1C1E] p-4 md:p-8 font-sans">

  
      <div className="max-w-6xl mx-auto mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-[#43474E] mb-1">
            <span>System Settings</span>
            <span>&gt;</span>
            <span>Roles</span>
            <span>&gt;</span>
            <span className="text-[#1A1C1E] font-medium">Help Desk Agent</span>
          </div>
          <h1 className="text-3xl font-semibold text-[#1A1C1E] tracking-tight">Role Detail & Permissions</h1>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="self-start md:self-auto bg-[#0061A4] hover:bg-[#1e7bc2] text-white px-6 py-3 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 disabled:opacity-50"
        >
          {isSaving ? "Saving changes..." : "Save Changes"}
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left/Center Column: Role Info & Permissions Grid */}
        <div className="lg:col-span-2 space-y-6">

          {/* Role Header Card (M3 Elevated Card) */}
          <div className="bg-[#DFE2EB] p-6 rounded-[28px] border border-[#C3C6CF] shadow-sm">
            <h2 className="text-xl font-medium text-[#1A1C1E] mb-1">Role: Help Desk Agent</h2>
            <p className="text-[#43474E] text-sm">Handles incoming support requests and user management visibility.</p>
          </div>

          {/* Permissions Group Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(permissionGroups).map(([groupName, permissions]) => (

              /* M3 Outlined Card */
              <div key={groupName} className="bg-[#F9FAFC] border border-[#C3C6CF] rounded-[28px] p-5 flex flex-col justify-between shadow-sm">
                <div>
                  {/* Group Header */}
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-md text-[#1A1C1E] tracking-wide uppercase text-xs opacity-75">{groupName}</h3>
                  </div>

                  {/* List of Permission Items */}
                  <div className="space-y-4 mb-6">
                    {permissions.map((p) => (
                      <div key={p.id} className="flex items-center justify-between py-1">
                        <span className="text-sm font-medium text-[#43474E]">{p.label}</span>

                        {/* M3 Switch Component */}
                        <button
                          onClick={() => handleToggle(groupName, p.id)}
                          className={`w-12 h-7 flex items-center rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                            p.enabled ? 'bg-[#0061A4]' : 'bg-[#E1E2E5] border-2 border-[#74777F]'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ${
                              p.enabled ? 'translate-x-5 bg-white' : 'translate-x-0 bg-[#74777F]'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons (M3 Tonal & Outlined) */}
                <div className="flex gap-2 border-t border-[#D9DAE0] pt-3 mt-auto">
                  <button
                    onClick={() => handleGrantAll(groupName)}
                    className="flex-1 bg-[#D1E4FF] hover:bg-[#AACAEF] text-[#001D36] text-xs font-medium py-2 rounded-full transition-colors"
                  >
                    Grant All
                  </button>
                  <button
                    onClick={() => handleRevokeAll(groupName)}
                    className="flex-1 border border-[#74777F] hover:bg-[#BA1A1A]/10 text-[#BA1A1A] text-xs font-medium py-2 rounded-full transition-colors"
                  >
                    Revoke All
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Quick Action Sidebar (M3 Surface Container) */}
        <div className="lg:col-span-1">
          <div className="bg-[#ECEEF4] rounded-[28px] p-6 border border-[#C3C6CF] sticky top-6">
            <h3 className="font-semibold text-sm text-[#1A1C1E] mb-4">Quick Actions</h3>

            <ul className="space-y-2">
              <li>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-medium text-[#43474E] hover:bg-[#DFE2EB] rounded-xl transition-colors">
                  <span className="text-lg">👥</span> Assign Users to Role
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-medium text-[#43474E] hover:bg-[#DFE2EB] rounded-xl transition-colors">
                  <span className="text-lg">📄</span> View Audit Log
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-medium text-[#43474E] hover:bg-[#DFE2EB] rounded-xl transition-colors">
                  <span className="text-lg">🔍</span> View Permissions Matrix
                </button>
              </li>
            </ul>

            <div className="mt-8 pt-4 border-t border-[#C3C6CF] text-center">
              <span className="text-xs text-[#74777F] block">Permissions managed via Laravel API</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}