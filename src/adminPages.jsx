
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Network,
  ShieldCheck,
  FileText,
  HandHeart,
  Heart,
  Church,
  CreditCard,
  MessageSquare,
  BarChart3,
  Search,
  Bell,
  Settings,
  Menu,
  X,
  Check,
  Ban,
  Eye,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Filter,
  Send,
  TrendingUp,
  Wallet,
  UserCheck,
  Mail,
  ChevronRight,
  Building2,
  CalendarDays,
  MapPin,
} from "lucide-react";
import {
  emptyLocationFilters,
  filterByLocation,
  updateLocationFilter,
} from "./locationFilterUtils";
import LocationFilters from "./LocationFilters";
import { BackButton } from "./RouteNavigation";

const adminNavigation = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Member Approvals", path: "/admin/members", icon: Users },
  { label: "Committees", path: "/admin/committees", icon: Network },
  { label: "Profile Verification", path: "/admin/verification", icon: ShieldCheck },
  { label: "Events", path: "/admin/content", icon: CalendarDays },
  { label: "Matrimony", path: "/admin/matrimony", icon: Heart },
  { label: "Spiritual", path: "/admin/spiritual", icon: Church },
  { label: "Welfare", path: "/admin/welfare", icon: HandHeart },
  { label: "Payments", path: "/admin/payments", icon: CreditCard },
  { label: "Communications", path: "/admin/communications", icon: MessageSquare },
  { label: "Admin Hierarchy", path: "/admin/locations", icon: MapPin },
  { label: "Reports & Settings", path: "/admin/reports", icon: BarChart3 },
];

const adminNotifications = [
  {
    id: "MEM-1001",
    title: "New member application",
    message: "Arjun Reddy submitted an application for review.",
    time: "Today",
    href: "/admin/members",
  },
  {
    id: "VER-001",
    title: "Identity verification pending",
    message: "Karthik Naidu's identity document is ready for review.",
    time: "Today",
    href: "/admin/verification",
  },
  {
    id: "WEL-001",
    title: "Welfare request submitted",
    message: "Student Education Assistance needs attention.",
    time: "Today",
    href: "/admin/welfare",
  },
  {
    id: "CNT-002",
    title: "Content awaiting review",
    message: "Education Support Initiative is waiting for approval.",
    time: "Today",
    href: "/admin/content",
  },
];

const adminNotificationReadStorageKey = "murlyKrishna.admin.notifications.read";

const initialMembers = [
  { id: "MEM-1001", name: "Arjun Reddy", email: "arjun@example.com", category: "Professional", date: "Oct 22, 2026", status: "Pending", location: "Venkatachalam, Nellore, Andhra Pradesh", state: "Andhra Pradesh", district: "Nellore", mandal: "Nellore Rural", village: "Venkatachalam" },
  { id: "MEM-1002", name: "Priya Sharma", email: "priya@example.com", category: "Student", date: "Oct 21, 2026", status: "Pending", location: "Chandragiri, Tirupati, Andhra Pradesh", state: "Andhra Pradesh", district: "Tirupati", mandal: "Tirupati Rural", village: "Chandragiri" },
  { id: "MEM-1003", name: "Rahul Varma", email: "rahul@example.com", category: "Business", date: "Oct 20, 2026", status: "Approved", location: "Anandapuram, Visakhapatnam, Andhra Pradesh", state: "Andhra Pradesh", district: "Visakhapatnam", mandal: "Anandapuram", village: "Anandapuram" },
  { id: "MEM-1004", name: "Sneha Kumar", email: "sneha@example.com", category: "Professional", date: "Oct 19, 2026", status: "Pending", location: "Shamirpet, Hyderabad, Telangana", state: "Telangana", district: "Hyderabad", mandal: "Secunderabad", village: "Shamirpet" },
  { id: "MEM-1005", name: "Vikram Rao", email: "vikram@example.com", category: "Business", date: "Oct 18, 2026", status: "Rejected", location: "Dharmasagar, Warangal, Telangana", state: "Telangana", district: "Warangal", mandal: "Hanamkonda", village: "Dharmasagar" },
];

const adminDashboardMemberCounts = {
  total: 2486,
  active: 1840,
  inactive: 646,
};

const demoAdminScopes = {
  main: {},
  country: {},
  state: { state: "Andhra Pradesh" },
  district: { state: "Andhra Pradesh", district: "Nellore" },
  mandal: {
    state: "Andhra Pradesh",
    district: "Nellore",
    mandal: "Nellore Rural",
  },
  village: {
    state: "Andhra Pradesh",
    district: "Nellore",
    mandal: "Nellore Rural",
    village: "Venkatachalam",
  },
};

const demoAdminRoleLabels = {
  main: "Main Admin",
  country: "Country Admin",
  state: "State Admin",
  district: "District Admin",
  mandal: "Mandal Admin",
  village: "Village Admin",
};

const initialCommittees = [
  { id: "COM-001", name: "Education Committee", lead: "Arjun Reddy", members: 12, status: "Active" },
  { id: "COM-002", name: "Welfare Committee", lead: "Priya Sharma", members: 8, status: "Active" },
  { id: "COM-003", name: "Business Development", lead: "Rahul Varma", members: 10, status: "Active" },
  { id: "COM-004", name: "Youth Committee", lead: "Sneha Kumar", members: 6, status: "Pending" },
];

const initialVerification = [
  { id: "VER-001", name: "Karthik Naidu", type: "Identity document", submitted: "Oct 22, 2026", status: "Pending" },
  { id: "VER-002", name: "Meera Patel", type: "Address proof", submitted: "Oct 21, 2026", status: "Pending" },
  { id: "VER-003", name: "Ananya Reddy", type: "Professional certificate", submitted: "Oct 20, 2026", status: "Verified" },
];

const initialContent = [
  { id: "CNT-001", name: "Annual Community Gathering", type: "Event", author: "Admin Team", date: "Oct 22, 2026", status: "Published" },
  { id: "CNT-002", name: "Education Support Initiative", type: "Announcement", author: "Welfare Team", date: "Oct 21, 2026", status: "Draft" },
  { id: "CNT-003", name: "Community Newsletter", type: "News", author: "Editorial Team", date: "Oct 20, 2026", status: "Published" },
  { id: "CNT-004", name: "Volunteer Registration", type: "Announcement", author: "Admin Team", date: "Oct 19, 2026", status: "Pending" },
];

const initialMatrimonyProfiles = [];
const initialSpiritualResources = [];

const initialWelfare = [
  { id: "WEL-001", name: "Student Education Assistance", applicant: "Ravi Kumar", type: "Education", amount: "₹15,000", status: "Pending" },
  { id: "WEL-002", name: "Medical Support Request", applicant: "Sita Devi", type: "Healthcare", amount: "₹10,000", status: "Under Review" },
  { id: "WEL-003", name: "Emergency Family Support", applicant: "Mohan Rao", type: "Emergency", amount: "₹20,000", status: "Approved" },
];

const initialPayments = [
  { id: "PAY-1001", name: "Arjun Reddy", type: "Membership", amount: "₹1,000", date: "Oct 22, 2026", status: "Completed" },
  { id: "PAY-1002", name: "Priya Sharma", type: "Event Registration", amount: "₹500", date: "Oct 21, 2026", status: "Pending" },
  { id: "PAY-1003", name: "Rahul Varma", type: "Donation", amount: "₹5,000", date: "Oct 20, 2026", status: "Completed" },
  { id: "PAY-1004", name: "Sneha Kumar", type: "Membership", amount: "₹1,000", date: "Oct 19, 2026", status: "Failed" },
];

const initialMessages = [
  { id: "MSG-001", name: "Membership Renewal Reminder", audience: "All Members", date: "Oct 22, 2026", status: "Draft" },
  { id: "MSG-002", name: "Community Event Announcement", audience: "All Members", date: "Oct 21, 2026", status: "Sent" },
  { id: "MSG-003", name: "Volunteer Recruitment", audience: "Volunteers", date: "Oct 20, 2026", status: "Scheduled" },
];

const initialAdminChats = [
  {
    id: "MEM-1001",
    name: "Arjun Reddy",
    location: "Venkatachalam, Nellore",
    messages: [
      {
        id: "CHAT-1001-1",
        sender: "member",
        text: "Hi, I submitted my membership application. Is anything else needed?",
        createdAt: "2026-12-04T09:10:00.000Z",
      },
      {
        id: "CHAT-1001-2",
        sender: "admin",
        text: "We received it. The team will contact you if any additional documents are needed.",
        createdAt: "2026-12-04T09:18:00.000Z",
      },
    ],
  },
  {
    id: "MEM-1002",
    name: "Priya Sharma",
    location: "Chandragiri, Tirupati",
    messages: [
      {
        id: "CHAT-1002-1",
        sender: "member",
        text: "Can I update my contact details after submitting the form?",
        createdAt: "2026-12-04T08:42:00.000Z",
      },
      {
        id: "CHAT-1002-2",
        sender: "admin",
        text: "Yes. Please update them from your profile and let us know if you need help.",
        createdAt: "2026-12-04T08:50:00.000Z",
      },
    ],
  },
  {
    id: "MEM-1003",
    name: "Rahul Varma",
    location: "Anandapuram, Visakhapatnam",
    messages: [
      {
        id: "CHAT-1003-1",
        sender: "member",
        text: "When will the next community event details be shared?",
        createdAt: "2026-12-03T15:20:00.000Z",
      },
      {
        id: "CHAT-1003-2",
        sender: "admin",
        text: "We will post the confirmed schedule in the Events section.",
        createdAt: "2026-12-03T15:32:00.000Z",
      },
    ],
  },
  {
    id: "MEM-1004",
    name: "Sneha Kumar",
    location: "Shamirpet, Hyderabad",
    messages: [
      {
        id: "CHAT-1004-1",
        sender: "member",
        text: "I uploaded my identity document. Could you confirm it was received?",
        createdAt: "2026-12-03T12:05:00.000Z",
      },
      {
        id: "CHAT-1004-2",
        sender: "admin",
        text: "It is in the review queue. We will update you once the review is complete.",
        createdAt: "2026-12-03T12:16:00.000Z",
      },
    ],
  },
];

const adminChatStorageKey = "murlyKrishna.admin.chat.v1";

const resourceConfig = {
  members: {
    title: "Member Approvals",
    eyebrow: "Member administration",
    description: "Review membership applications and manage member approval status.",
    icon: Users,
    searchPlaceholder: "Search name, email, or member ID...",
    columns: [
      ["id", "Member ID"],
      ["name", "Member"],
      ["category", "Category"],
      ["location", "Location"],
      ["date", "Applied"],
      ["status", "Status"],
    ],
    initialData: initialMembers,
    filters: ["All", "Pending", "Approved", "Rejected"],
    actions: ["Approve", "Reject"],
    buttonLabel: "Add member",
  },
  committees: {
    title: "Committees",
    eyebrow: "Community governance",
    description: "Organize committees, manage leadership, and review committee status.",
    icon: Network,
    searchPlaceholder: "Search committee or committee lead...",
    columns: [
      ["id", "Committee ID"],
      ["name", "Committee"],
      ["lead", "Committee lead"],
      ["members", "Members"],
      ["status", "Status"],
    ],
    initialData: initialCommittees,
    filters: ["All", "Active", "Pending", "Inactive"],
    actions: ["Activate", "Deactivate"],
    buttonLabel: "Create committee",
  },
  verification: {
    title: "Profile Verification",
    eyebrow: "Trust & safety",
    description: "Review submitted verification documents and update review outcomes.",
    icon: ShieldCheck,
    searchPlaceholder: "Search member, document, or verification ID...",
    columns: [
      ["id", "Request ID"],
      ["name", "Member"],
      ["type", "Document type"],
      ["submitted", "Submitted"],
      ["status", "Status"],
    ],
    initialData: initialVerification,
    filters: ["All", "Pending", "Verified", "Rejected"],
    actions: ["Verify", "Reject"],
    buttonLabel: "Review queue",
  },
  content: {
    title: "Event Management",
    eyebrow: "Events & publishing",
    description: "Manage community events, announcements, news, and published content.",
    icon: FileText,
    searchPlaceholder: "Search title, type, or author...",
    columns: [
      ["id", "Content ID"],
      ["name", "Title"],
      ["type", "Type"],
      ["author", "Author"],
      ["status", "Status"],
    ],
    initialData: initialContent,
    filters: ["All", "Published", "Draft", "Pending", "Archived"],
    actions: ["Publish", "Archive"],
    buttonLabel: "Create content",
  },
  matrimony: {
    title: "Matrimony Management",
    eyebrow: "Member connections",
    description: "Review matrimony profiles and manage their approval and visibility status.",
    icon: Heart,
    searchPlaceholder: "Search profile, profession, or location...",
    columns: [
      ["id", "Profile ID"],
      ["name", "Member"],
      ["age", "Age"],
      ["profession", "Profession"],
      ["location", "Location"],
      ["status", "Status"],
    ],
    initialData: initialMatrimonyProfiles,
    filters: ["All", "Pending", "Active", "Inactive", "Rejected"],
    actions: ["Approve", "Reject", "Deactivate", "Activate"],
    buttonLabel: "Add profile",
  },
  spiritual: {
    title: "Spiritual Management",
    eyebrow: "Culture & spirituality",
    description: "Manage spiritual gatherings, study groups, and community resources.",
    icon: Church,
    searchPlaceholder: "Search event, category, or location...",
    columns: [
      ["id", "Resource ID"],
      ["name", "Name"],
      ["category", "Category"],
      ["location", "Location"],
      ["schedule", "Schedule"],
      ["status", "Status"],
    ],
    initialData: initialSpiritualResources,
    filters: ["All", "Published", "Draft", "Scheduled", "Archived"],
    actions: ["Publish", "Archive"],
    buttonLabel: "Add spiritual resource",
  },
  welfare: {
    title: "Welfare Management",
    eyebrow: "Community assistance",
    description: "Review assistance requests, manage applications, and track support programs.",
    icon: HandHeart,
    searchPlaceholder: "Search applicant, request ID, or program...",
    columns: [
      ["id", "Request ID"],
      ["name", "Program"],
      ["applicant", "Applicant"],
      ["amount", "Requested amount"],
      ["status", "Status"],
    ],
    initialData: initialWelfare,
    filters: ["All", "Pending", "Under Review", "Approved", "Rejected"],
    actions: ["Approve", "Reject"],
    buttonLabel: "New program",
  },
  payments: {
    title: "Payments",
    eyebrow: "Financial overview",
    description: "Review sample transactions and monitor payment status.",
    icon: CreditCard,
    searchPlaceholder: "Search transaction, member, or payment type...",
    columns: [
      ["id", "Transaction ID"],
      ["name", "Member"],
      ["type", "Payment type"],
      ["amount", "Amount"],
      ["date", "Date"],
      ["status", "Status"],
    ],
    initialData: initialPayments,
    filters: ["All", "Completed", "Pending", "Failed", "Refunded"],
    actions: [],
    buttonLabel: "Export report",
  },
  communications: {
    title: "Communications",
    eyebrow: "Member engagement",
    description: "Prepare announcements and manage communication campaign drafts.",
    icon: MessageSquare,
    searchPlaceholder: "Search campaign or audience...",
    columns: [
      ["id", "Campaign ID"],
      ["name", "Campaign"],
      ["audience", "Audience"],
      ["date", "Date"],
      ["status", "Status"],
    ],
    initialData: initialMessages,
    filters: ["All", "Draft", "Scheduled", "Sent"],
    actions: ["Send", "Cancel"],
    buttonLabel: "New campaign",
  },
};

const statusStyles = {
  Pending: "bg-amber-50 text-amber-700 ring-amber-200",
  "Under Review": "bg-sky-50 text-sky-700 ring-sky-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Published: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Verified: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Sent: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-200",
  Failed: "bg-rose-50 text-rose-700 ring-rose-200",
  Inactive: "bg-slate-100 text-slate-600 ring-slate-200",
  Deactivated: "bg-slate-100 text-slate-600 ring-slate-200",
  Archived: "bg-slate-100 text-slate-600 ring-slate-200",
  Draft: "bg-violet-50 text-violet-700 ring-violet-200",
  Scheduled: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  Cancelled: "bg-slate-100 text-slate-600 ring-slate-200",
};

function StatusBadge({ status }) {
  const style =
    statusStyles[status] || "bg-slate-100 text-slate-600 ring-slate-200";

  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${style}`}>
      <span className="mr-1.5 mt-1 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function AdminShell({
  title,
  description,
  icon: PageIcon,
  children,
  showBack = true,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [readNotificationIds, setReadNotificationIds] = useState(() => {
    if (typeof window === "undefined") return [];
    const storedIds = window.localStorage.getItem(adminNotificationReadStorageKey);
    if (!storedIds) return [];
    const knownIds = new Set(adminNotifications.map((notification) => notification.id));
    return storedIds
      .split(",")
      .filter((id) => knownIds.has(id));
  });
  const notificationsRef = useRef(null);
  const currentPath =
    typeof window !== "undefined" ? window.location.pathname : "/admin";
  const unreadNotificationCount = adminNotifications.filter(
    (notification) => !readNotificationIds.includes(notification.id)
  ).length;

  useEffect(() => {
    if (!notificationsOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setNotificationsOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [notificationsOpen]);

  const saveReadNotificationIds = (ids) => {
    window.localStorage.setItem(adminNotificationReadStorageKey, ids.join(","));
    setReadNotificationIds(ids);
  };
  const markNotificationRead = (id) => {
    if (readNotificationIds.includes(id)) return;
    saveReadNotificationIds([...readNotificationIds, id]);
  };
  const markAllNotificationsRead = () => {
    saveReadNotificationIds(
      adminNotifications.map((notification) => notification.id)
    );
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <Link to="/admin" className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-200">
          <Users size={23} />
        </div>
        <div>
          <p className="font-bold tracking-tight text-slate-900">Community</p>
          <p className="mt-0.5 text-xs font-medium text-slate-500">Admin Console</p>
        </div>
      </Link>

      <div className="mx-4 mb-4 rounded-xl bg-indigo-50 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
          <ShieldCheck size={15} />
          Administration
        </div>
        <p className="mt-1 text-xs leading-5 text-indigo-800/70">
          Manage your community platform.
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Workspace
        </p>
        {adminNavigation.map((item) => {
          const Icon = item.icon;
          const active =
            item.path === "/admin"
              ? currentPath === "/admin"
              : currentPath === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                active
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "text-slate-600 hover:bg-slate-100 hover:text-indigo-700"
              }`}
            >
              <Icon size={18} />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight size={15} />}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 p-4">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
        >
          <LayoutDashboard size={18} />
          Member dashboard
          <ArrowUpRight size={15} className="ml-auto" />
        </Link>
        <div className="mt-3 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">
            AD
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              Admin User
            </p>
            <p className="text-xs text-slate-500">Demo administrator</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[270px] border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-slate-950/50"
          />
          <aside className="absolute inset-y-0 left-0 w-[290px] bg-white shadow-2xl">
            <div className="flex items-center justify-end px-4 pt-3">
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>
            <div className="h-[calc(100%-48px)]">
              <SidebarContent />
            </div>
          </aside>
        </div>
      )}

      <div className="lg:pl-[270px]">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
          <div className="flex min-h-[76px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-9">
            <div className="flex min-w-0 items-center gap-3">
              {showBack && <BackButton compact className="shrink-0" />}
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
                className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 lg:hidden"
              >
                <Menu size={20} />
              </button>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <PageIcon size={21} />
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
                  {title}
                </h1>
                <p className="hidden truncate text-xs text-slate-500 sm:block">
                  {description}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="hidden rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 sm:inline-flex">
                Demo environment
              </span>
              <div ref={notificationsRef} className="relative">
                <button
                  type="button"
                  onClick={() => setNotificationsOpen((open) => !open)}
                  aria-label={`Notifications, ${unreadNotificationCount} unread`}
                  aria-expanded={notificationsOpen}
                  aria-controls="admin-notifications-panel"
                  title="Notifications"
                  className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Bell size={19} />
                  {unreadNotificationCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-rose-500 px-1 text-[10px] font-bold text-white">
                      {unreadNotificationCount}
                    </span>
                  )}
                </button>
                {notificationsOpen && (
                  <section
                    id="admin-notifications-panel"
                    aria-label="Notifications"
                    className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
                  >
                    <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-4">
                      <div>
                        <h2 className="font-bold text-slate-900">Notifications</h2>
                        <p className="mt-1 text-xs text-slate-500">
                          {unreadNotificationCount} unread
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {unreadNotificationCount > 0 && (
                          <button
                            type="button"
                            onClick={markAllNotificationsRead}
                            className="rounded-lg px-2 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50"
                          >
                            Mark all read
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setNotificationsOpen(false)}
                          aria-label="Close notifications"
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                        >
                          <X size={17} />
                        </button>
                      </div>
                    </div>
                    <div className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
                      {adminNotifications.map((notification) => {
                        const isRead = readNotificationIds.includes(notification.id);

                        return (
                          <Link
                            key={notification.id}
                            to={notification.href}
                            onClick={() => {
                              markNotificationRead(notification.id);
                              setNotificationsOpen(false);
                            }}
                            className={`flex gap-3 p-4 transition hover:bg-slate-50 ${
                              isRead ? "bg-white" : "bg-indigo-50/40"
                            }`}
                          >
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                                isRead ? "bg-slate-300" : "bg-indigo-600"
                              }`}
                            />
                            <span className="min-w-0 flex-1">
                              <span className="flex items-start justify-between gap-2">
                                <span className="text-sm font-semibold text-slate-800">
                                  {notification.title}
                                </span>
                                {!isRead && (
                                  <span className="shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                                    New
                                  </span>
                                )}
                              </span>
                              <span className="mt-1 block text-xs leading-5 text-slate-600">
                                {notification.message}
                              </span>
                              <span className="mt-2 block text-[10px] text-slate-400">
                                {notification.time} · Demo notification
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                    <p className="border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-[10px] leading-4 text-slate-500">
                      Demo notifications. Read status is saved in this browser.
                    </p>
                  </section>
                )}
              </div>
              <Link
                to="/profile-setup"
                aria-label="Admin profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white"
              >
                AD
              </Link>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">
          {children}
          <footer className="mt-12 border-t border-slate-200 py-6 text-center text-xs leading-5 text-slate-400">
            Community Admin Console · Frontend demonstration · Connect secure APIs before production use.
          </footer>
        </main>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  note,
  icon: Icon,
  tone = "indigo",
  onClick,
  isActive = false,
  actionLabel = "Click to view breakdown",
  activeLabel = "Showing breakdown",
  controlsId = "hierarchy-summary-details",
}) {
  const tones = {
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    violet: "bg-violet-50 text-violet-600",
    rose: "bg-rose-50 text-rose-600",
    sky: "bg-sky-50 text-sky-600",
  };
  const Card = onClick ? "button" : "div";

  return (
    <Card
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-expanded={onClick ? isActive : undefined}
      aria-controls={onClick ? controlsId : undefined}
      className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
        isActive ? "border-indigo-300 ring-2 ring-indigo-100" : "border-slate-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">{note}</p>
      {onClick && (
        <p className="mt-1 text-[10px] font-semibold text-indigo-600">
          {isActive ? activeLabel : actionLabel}
        </p>
      )}
    </Card>
  );
}

export function AdminDashboard() {
  return (
    <AdminShell
      title="Admin Dashboard"
      description="Overview of your community platform"
      icon={LayoutDashboard}
      showBack={false}
    >
      <div className="relative isolate mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-6 sm:p-9">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-100">
              <ShieldCheck size={14} />
              Administration center
            </span>
            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              Welcome to your control center.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100/80 sm:text-base">
              Review applications, manage community services, and monitor activity from one place.
            </p>
          </div>
          <Link
            to="/admin/members"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-900 transition hover:-translate-y-0.5 hover:bg-indigo-50"
          >
            Review applications
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <MetricCard label="Total members" value={adminDashboardMemberCounts.total.toLocaleString()} note="Illustrative total member count" icon={Users} tone="indigo" />
        <MetricCard label="Active members" value={adminDashboardMemberCounts.active.toLocaleString()} note="Illustrative active member count" icon={UserCheck} tone="emerald" />
        <MetricCard label="Inactive members" value={adminDashboardMemberCounts.inactive.toLocaleString()} note="Illustrative inactive member count" icon={Ban} tone="rose" />
        <MetricCard label="Pending approvals" value="24" note="Sample applications awaiting review" icon={Clock3} tone="amber" />
        <MetricCard label="Verified members" value="1,840" note="Illustrative verification count" icon={UserCheck} tone="emerald" />
        <MetricCard label="Payment volume" value="₹2.4L" note="Sample reporting figure, not live revenue" icon={Wallet} tone="violet" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h3 className="font-bold text-slate-900">Recent applications</h3>
              <p className="mt-1 text-xs text-slate-500">Sample member requests</p>
            </div>
            <Link to="/admin/members" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {initialMembers.slice(0, 4).map((member) => (
              <div key={member.id} className="flex items-center justify-between gap-3 p-4 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
                    {member.name.split(" ").map((part) => part[0]).join("")}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">{member.name}</p>
                    <p className="mt-1 truncate text-xs text-slate-500">{member.email}</p>
                  </div>
                </div>
                <StatusBadge status={member.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-bold text-slate-900">Quick actions</h3>
          <p className="mt-1 text-xs text-slate-500">Jump into a management area</p>
          <div className="mt-5 space-y-3">
            {[
              [Users, "Approve members", "Review new applications", "/admin/members"],
              [ShieldCheck, "Review profiles", "Review profile verification submissions", "/admin/verification"],
              [HandHeart, "Welfare requests", "Review assistance applications", "/admin/welfare"],
              [FileText, "Manage events", "Manage events and community publishing", "/admin/content"],
            ].map(([Icon, title, subtitle, href]) => (
              <Link key={href} to={href} className="group flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-indigo-100 hover:bg-indigo-50/60">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 group-hover:bg-white group-hover:text-indigo-600">
                  <Icon size={19} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800">{title}</p>
                  <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                </div>
                <ChevronRight size={17} className="text-slate-400 group-hover:text-indigo-600" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 shrink-0 text-amber-700" size={20} />
          <div>
            <h3 className="font-bold text-amber-950">Demo data notice</h3>
            <p className="mt-1 text-sm leading-6 text-amber-900/80">
              Dashboard metrics are illustrative values. Replace them with authenticated backend API responses before relying on these figures.
            </p>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}

function loadAdminChatData() {
  if (typeof window === "undefined") {
    return { conversations: initialAdminChats, notice: "" };
  }

  const savedChats = window.localStorage.getItem(adminChatStorageKey);
  if (!savedChats) return { conversations: initialAdminChats, notice: "" };

  let parsedChats;
  try {
    parsedChats = JSON.parse(savedChats);
  } catch {
    return {
      conversations: initialAdminChats,
      notice: "Saved chat history could not be read. Showing sample conversations.",
    };
  }

  const validMessages = (messages) =>
    Array.isArray(messages) &&
    messages.every(
      (message) =>
        message &&
        typeof message.id === "string" &&
        ["member", "admin"].includes(message.sender) &&
        typeof message.text === "string" &&
        typeof message.createdAt === "string"
    );
  const savedConversationIds = new Set(
    Array.isArray(parsedChats) ? parsedChats.map((conversation) => conversation?.id) : []
  );
  const isValid =
    Array.isArray(parsedChats) &&
    parsedChats.length === initialAdminChats.length &&
    initialAdminChats.every((conversation) => savedConversationIds.has(conversation.id)) &&
    parsedChats.every(
      (conversation) =>
        conversation &&
        typeof conversation.name === "string" &&
        typeof conversation.location === "string" &&
        validMessages(conversation.messages)
    );

  return isValid
    ? { conversations: parsedChats, notice: "" }
    : {
        conversations: initialAdminChats,
        notice: "Saved chat history has an invalid format. Showing sample conversations.",
      };
}

function formatAdminChatTime(timestamp) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function AdminChat() {
  const [chatData, setChatData] = useState(loadAdminChatData);
  const [selectedConversationId, setSelectedConversationId] = useState(
    initialAdminChats[0].id
  );
  const [conversationSearch, setConversationSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [chatNotice, setChatNotice] = useState(chatData.notice);
  const messagesEndRef = useRef(null);
  const selectedConversation =
    chatData.conversations.find(
      (conversation) => conversation.id === selectedConversationId
    ) ?? chatData.conversations[0];
  const filteredConversations = chatData.conversations.filter((conversation) =>
    `${conversation.name} ${conversation.location} ${conversation.id}`
      .toLowerCase()
      .includes(conversationSearch.trim().toLowerCase())
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [selectedConversation.id, selectedConversation.messages.length]);

  const sendMessage = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const newMessage = {
      id: `${selectedConversation.id}-${Date.now()}`,
      sender: "admin",
      text,
      createdAt: new Date().toISOString(),
    };
    const updatedConversations = chatData.conversations.map((conversation) =>
      conversation.id === selectedConversation.id
        ? { ...conversation, messages: [...conversation.messages, newMessage] }
        : conversation
    );

    try {
      window.localStorage.setItem(
        adminChatStorageKey,
        JSON.stringify(updatedConversations)
      );
    } catch {
      setChatNotice("Message could not be saved in this browser. Check storage access and try again.");
      return;
    }

    setChatData({ conversations: updatedConversations, notice: "" });
    setChatNotice("");
    setDraft("");
  };

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <MessageSquare size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Member chat</h3>
            <p className="mt-1 text-sm text-slate-500">
              Reply to member conversations from one place.
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="border-b border-slate-100 lg:border-b-0 lg:border-r">
          <div className="border-b border-slate-100 p-3">
            <label className="relative block">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                aria-label="Search conversations"
                value={conversationSearch}
                onChange={(event) => setConversationSearch(event.target.value)}
                placeholder="Search members..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-400 focus:bg-white"
              />
            </label>
          </div>
          <div className="max-h-72 overflow-y-auto lg:max-h-[520px]">
            {filteredConversations.map((conversation) => {
              const latestMessage =
                conversation.messages[conversation.messages.length - 1];
              const isSelected = conversation.id === selectedConversation.id;

              return (
                <button
                  key={conversation.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedConversationId(conversation.id)}
                  className={`flex w-full items-start gap-3 border-b border-slate-100 p-4 text-left transition ${
                    isSelected ? "bg-indigo-50/70" : "hover:bg-slate-50"
                  }`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                    {conversation.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-slate-800">
                        {conversation.name}
                      </span>
                      <span className="shrink-0 text-[10px] text-slate-400">
                        {latestMessage ? formatAdminChatTime(latestMessage.createdAt) : ""}
                      </span>
                    </span>
                    <span className="mt-1 block truncate text-xs text-slate-500">
                      {conversation.location}
                    </span>
                    <span className="mt-1 block truncate text-xs text-slate-400">
                      {latestMessage?.text ?? "No messages yet"}
                    </span>
                  </span>
                </button>
              );
            })}
            {filteredConversations.length === 0 && (
              <p className="p-5 text-center text-sm text-slate-500">
                No conversations match your search.
              </p>
            )}
          </div>
        </aside>

        <div className="flex min-h-[480px] flex-col">
          <div className="flex items-center gap-3 border-b border-slate-100 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
              {selectedConversation.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </span>
            <div className="min-w-0">
              <h4 className="truncate text-sm font-bold text-slate-900">
                {selectedConversation.name}
              </h4>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                {selectedConversation.id} · {selectedConversation.location}
              </p>
            </div>
          </div>

          <div
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4"
          >
            {selectedConversation.messages.map((message) => {
              const sentByAdmin = message.sender === "admin";

              return (
                <div
                  key={message.id}
                  className={`flex ${sentByAdmin ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      sentByAdmin
                        ? "rounded-br-md bg-indigo-600 text-white"
                        : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words text-sm leading-5">
                      {message.text}
                    </p>
                    <p
                      className={`mt-1.5 text-right text-[10px] ${
                        sentByAdmin ? "text-indigo-100" : "text-slate-400"
                      }`}
                    >
                      {sentByAdmin ? "You" : selectedConversation.name} ·{" "}
                      {formatAdminChatTime(message.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendMessage} className="border-t border-slate-100 p-3 sm:p-4">
            <div className="flex items-end gap-2">
              <textarea
                aria-label={`Message to ${selectedConversation.name}`}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                rows={2}
                maxLength={2000}
                placeholder="Write a message... (Enter to send)"
                className="min-h-12 flex-1 resize-y rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={16} />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">
        {chatNotice ? (
          <p role="alert" className="text-xs leading-5 text-rose-700">
            {chatNotice}
          </p>
        ) : (
          <p className="text-xs leading-5 text-slate-500">
            Demo chat: messages are saved in this browser only and are not delivered to members.
          </p>
        )}
      </div>
    </section>
  );
}

function ResourcePage({ type }) {
  const config = resourceConfig[type];
  const PageIcon = config.icon;

  const [rows, setRows] = useState(config.initialData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [adminPreviewRole, setAdminPreviewRole] = useState("main");
  const [locationFilters, setLocationFilters] = useState(emptyLocationFilters);
  const [notice, setNotice] = useState("");
  const [modal, setModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newExtra, setNewExtra] = useState("");
  const adminScope =
    type === "members" ? demoAdminScopes[adminPreviewRole] : demoAdminScopes.main;

  const scopedRows = useMemo(
    () =>
      rows.filter((row) =>
        Object.entries(adminScope).every(([level, value]) => row[level] === value)
      ),
    [rows, adminScope]
  );
  const locationScopedRows = useMemo(
    () => filterByLocation(scopedRows, locationFilters),
    [scopedRows, locationFilters]
  );

  const filteredRows = useMemo(() => {
    const query = search.toLowerCase().trim();

    return locationScopedRows.filter((row) => {
      const values = Object.values(row).join(" ").toLowerCase();
      const matchesSearch = !query || values.includes(query);
      const matchesFilter = filter === "All" || row.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [locationScopedRows, search, filter]);

  const pendingCount = locationScopedRows.filter((row) =>
    ["Pending", "Under Review", "Draft", "Scheduled"].includes(row.status)
  ).length;
  const completedCount = locationScopedRows.filter((row) =>
    ["Approved", "Verified", "Active", "Completed", "Published", "Sent"].includes(row.status)
  ).length;
  const summaryRows = type === "members" ? filteredRows : locationScopedRows;
  const filteredPendingCount = summaryRows.filter((row) =>
    ["Pending", "Under Review", "Draft", "Scheduled"].includes(row.status)
  ).length;
  const filteredCompletedCount = summaryRows.filter((row) =>
    ["Approved", "Verified", "Active", "Completed", "Published", "Sent"].includes(row.status)
  ).length;

  const handleLocationFilterChange = (level, value) => {
    setLocationFilters((current) =>
      updateLocationFilter(current, level, value)
    );
  };

  const setMessage = (message) => {
    setNotice(message);
  };

  const updateStatus = (id, action) => {
    const nextStatus = {
      Approve: "Approved",
      Reject: "Rejected",
      Verify: "Verified",
      Activate: "Active",
      Deactivate: "Inactive",
      Publish: "Published",
      Archive: "Archived",
      Send: "Sent",
      Cancel: "Cancelled",
    }[action];

    if (!nextStatus) return;

    setRows((current) =>
      current.map((row) =>
        row.id === id ? { ...row, status: nextStatus } : row
      )
    );
    setMessage(`${id} updated to "${nextStatus}" in this demo only.`);
  };

  const filterControls = (
    <>
      {type === "members" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <div>
              <h3 className="font-bold text-slate-900">Location filters</h3>
              <p className="mt-1 text-sm text-slate-500">
                Preview member records within an admin&apos;s assigned location.
              </p>
            </div>
            <label className="block lg:w-64">
              <span className="mb-1.5 block text-xs font-semibold text-slate-600">
                Preview admin role
              </span>
              <select
                aria-label="Preview admin role"
                value={adminPreviewRole}
                onChange={(event) => {
                  setAdminPreviewRole(event.target.value);
                  setLocationFilters(emptyLocationFilters);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
              >
                {Object.entries(demoAdminRoleLabels).map(([role, label]) => (
                  <option key={role} value={role}>{label}</option>
                ))}
              </select>
            </label>
          </div>
          <LocationFilters
            records={scopedRows}
            filters={locationFilters}
            fixedFilters={adminScope}
            onChange={handleLocationFilterChange}
          />
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-800">
            Demo only: member locations and admin assignments are sample data.
            These client-side filters do not enforce access control.
          </p>
        </div>
      )}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={config.searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-400" />
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="min-w-36 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
            >
              {config.filters.map((item) => (
                <option key={item} value={item}>{item === "All" ? "All statuses" : item}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-slate-500">
            Showing {filteredRows.length} of {locationScopedRows.length} records
            {type === "members" ? " in this location scope" : ""}
          </p>
          <button
            onClick={() => {
              setSearch("");
              setFilter("All");
              setLocationFilters(emptyLocationFilters);
            }}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Reset filters
          </button>
        </div>
      </div>
    </>
  );

  const handlePrimaryAction = () => {
    if (type === "payments") {
      setMessage("Demo only: connect a reporting API to export real payment data.");
      return;
    }
    if (type === "verification") {
      setMessage("Select a verification request below to review its status.");
      return;
    }
    setNewName("");
    setNewExtra("");
    setModal(true);
  };

  const addDemoRow = (event) => {
    event.preventDefault();

    if (!newName.trim()) return;

    const prefix = {
      members: "MEM",
      committees: "COM",
      content: "CNT",
      matrimony: "MAT",
      spiritual: "SPT",
      welfare: "WEL",
      communications: "MSG",
    }[type] || "NEW";

    let newRow;

    if (type === "members") {
      newRow = {
        id: `${prefix}-${Date.now().toString().slice(-5)}`,
        name: newName.trim(),
        email: newExtra.trim() || "Not provided",
        category: "New applicant",
        date: "Just now",
        status: "Pending",
      };
    } else if (type === "committees") {
      newRow = {
        id: `${prefix}-${Date.now().toString().slice(-5)}`,
        name: newName.trim(),
        lead: newExtra.trim() || "Not assigned",
        members: 0,
        status: "Pending",
      };
    } else if (type === "content") {
      newRow = {
        id: `${prefix}-${Date.now().toString().slice(-5)}`,
        name: newName.trim(),
        type: newExtra.trim() || "Announcement",
        author: "Admin User",
        date: "Just now",
        status: "Draft",
      };
    } else if (type === "matrimony") {
      newRow = {
        id: `${prefix}-${Date.now().toString().slice(-5)}`,
        name: newName.trim(),
        age: "Not provided",
        profession: newExtra.trim() || "Not provided",
        location: "Not provided",
        status: "Pending",
      };
    } else if (type === "spiritual") {
      newRow = {
        id: `${prefix}-${Date.now().toString().slice(-5)}`,
        name: newName.trim(),
        category: newExtra.trim() || "Community resource",
        location: "To be confirmed",
        schedule: "To be scheduled",
        status: "Draft",
      };
    } else if (type === "welfare") {
      newRow = {
        id: `${prefix}-${Date.now().toString().slice(-5)}`,
        name: newName.trim(),
        applicant: newExtra.trim() || "Not assigned",
        type: "General",
        amount: "To be assessed",
        status: "Pending",
      };
    } else {
      newRow = {
        id: `${prefix}-${Date.now().toString().slice(-5)}`,
        name: newName.trim(),
        audience: newExtra.trim() || "All Members",
        date: "Not scheduled",
        status: "Draft",
      };
    }

    setRows((current) => [newRow, ...current]);
    setFilter("All");
    setSearch("");
    setLocationFilters(emptyLocationFilters);
    setModal(false);
    setMessage("Added to the current page state. It is not saved to a server.");
  };

  return (
    <AdminShell
      title={config.title}
      description={config.description}
      icon={PageIcon}
    >
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
            {config.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Manage {config.title.toLowerCase()}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            {config.description}
          </p>
        </div>
        <button
          onClick={handlePrimaryAction}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          {type === "payments" ? <BarChart3 size={17} /> : <Plus size={17} />}
          {config.buttonLabel}
        </button>
      </div>

      {type === "members" && (
        <div className="mb-6 space-y-4">
          {filterControls}
        </div>
      )}

      {type !== "matrimony" && type !== "spiritual" && (
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <MetricCard
            label={type === "members" ? "Members" : "Total records"}
            value={(type === "members" ? filteredRows.length : locationScopedRows.length).toString()}
            note={type === "members" ? "Members matching the current filters" : "Records currently loaded on this page"}
            icon={PageIcon}
            tone="indigo"
          />
          <MetricCard
            label="Needs attention"
            value={(type === "members" ? filteredPendingCount : pendingCount).toString()}
            note="Sample records in review or draft states"
            icon={Clock3}
            tone="amber"
          />
          <MetricCard
            label="Approved / complete"
            value={(type === "members" ? filteredCompletedCount : completedCount).toString()}
            note="Based on the current page status labels"
            icon={CheckCircle2}
            tone="emerald"
          />
        </div>
      )}

      {type === "payments" && (
        <div className="mb-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-medium text-slate-500">Sample completed transactions</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {rows.filter((row) => row.status === "Completed").length}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              This count is calculated from the demo table.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-medium text-slate-500">Payment processing</p>
            <p className="mt-2 text-lg font-bold text-slate-900">Not connected</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">
              Connect your payment provider and server-side transaction verification before production.
            </p>
          </div>
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {type !== "members" && filterControls}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {config.columns.map(([key, label]) => (
                  <th
                    key={key}
                    className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500"
                  >
                    {label}
                  </th>
                ))}
                <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row) => (
                <tr key={row.id} className="transition hover:bg-slate-50/80">
                  {config.columns.map(([key]) => (
                    <td key={key} className="px-5 py-4 text-sm">
                      {key === "status" ? (
                        <StatusBadge status={row[key]} />
                      ) : key === "name" ? (
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-700">
                            {(row[key] || "?")
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)}
                          </div>
                          <span className="whitespace-nowrap font-semibold text-slate-800">
                            {row[key]}
                          </span>
                        </div>
                      ) : (
                        <span className="whitespace-nowrap text-slate-600">
                          {row[key] ?? "—"}
                        </span>
                      )}
                    </td>
                  ))}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {config.actions.length > 0 ? (
                        config.actions.map((action) => {
                          const disabled =
                            (["Approve", "Verify", "Activate", "Publish", "Send"].includes(action) &&
                              ["Approved", "Verified", "Active", "Published", "Sent"].includes(row.status)) ||
                            (["Reject", "Deactivate", "Archive", "Cancel"].includes(action) &&
                              ["Rejected", "Inactive", "Archived", "Cancelled"].includes(row.status));

                          return (
                            <button
                              key={action}
                              disabled={disabled}
                              onClick={() => updateStatus(row.id, action)}
                              className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                                ["Approve", "Verify", "Activate", "Publish", "Send"].includes(action)
                                  ? "border-emerald-100 text-emerald-700 hover:bg-emerald-50"
                                  : "border-slate-200 text-slate-600 hover:bg-slate-100"
                              }`}
                            >
                              {action}
                            </button>
                          );
                        })
                      ) : (
                        <button
                          onClick={() => setMessage("Transaction detail view can be connected to your payments API.")}
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100"
                          aria-label={`View ${row.id}`}
                        >
                          <Eye size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr>
                  <td
                    colSpan={config.columns.length + 1}
                    className="px-5 py-14 text-center"
                  >
                    <Search className="mx-auto text-slate-300" size={28} />
                    <p className="mt-3 font-semibold text-slate-800">No records found</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search, status, role, or location filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
          <p className="text-xs leading-5 text-slate-500">
            Changes on this page exist only in browser memory. Demo role scopes are not access controls; enforce member-location authorization on authenticated server endpoints before production use.
          </p>
        </div>
      </section>

      {type === "communications" && <AdminChat />}

      {notice && (
        <div role="status" className="mt-5 flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm leading-6 text-indigo-800">
          <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
          <p>{notice}</p>
          <button onClick={() => setNotice("")} aria-label="Dismiss notice" className="ml-auto text-indigo-500 hover:text-indigo-800">
            <X size={17} />
          </button>
        </div>
      )}

      {modal && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModal(false);
          }}
        >
          <form
            onSubmit={addDemoRow}
            className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  {config.buttonLabel}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Add a sample record to this page.
                </p>
              </div>
              <button type="button" onClick={() => setModal(false)} aria-label="Close dialog" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
                <X size={19} />
              </button>
            </div>

            <label className="mt-6 block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                {type === "members" ? "Member name" :
                  type === "committees" ? "Committee name" :
                  type === "content" ? "Content title" :
                  type === "matrimony" ? "Profile name" :
                  type === "spiritual" ? "Resource or event name" :
                  type === "welfare" ? "Program name" : "Campaign name"}
              </span>
              <input
                autoFocus
                required
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                placeholder="Enter a name..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
              />
            </label>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                {type === "members" ? "Email address" :
                  type === "committees" ? "Committee lead" :
                  type === "content" ? "Content type" :
                  type === "matrimony" ? "Profession" :
                  type === "spiritual" ? "Category" :
                  type === "welfare" ? "Applicant name" : "Target audience"}
              </span>
              <input
                value={newExtra}
                onChange={(event) => setNewExtra(event.target.value)}
                placeholder="Optional"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
              />
            </label>

            <div className="mt-6 flex gap-3">
              <button type="button" onClick={() => setModal(false)} className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                Cancel
              </button>
              <button type="submit" className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
                Add demo record
              </button>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              This does not create a server record or send a real notification.
            </p>
          </form>
        </div>
      )}
    </AdminShell>
  );
}

export function MemberApprovals() {
  return <ResourcePage type="members" />;
}

export function Committees() {
  return <ResourcePage type="committees" />;
}

export function Verification() {
  return <ResourcePage type="verification" />;
}

export function ContentManagement() {
  return <ResourcePage type="content" />;
}

export function AdminMatrimonyManagement() {
  return <ResourcePage type="matrimony" />;
}

export function AdminSpiritualManagement() {
  return <ResourcePage type="spiritual" />;
}

export function WelfareManagement() {
  return <ResourcePage type="welfare" />;
}

export function Payments() {
  return <ResourcePage type="payments" />;
}

export function Communications() {
  return <ResourcePage type="communications" />;
}

const districtAdmins = [
  { id: "DIST-ADM-001", name: "Arjun Reddy", email: "arjun.admin@example.com" },
  { id: "DIST-ADM-002", name: "Priya Sharma", email: "priya.admin@example.com" },
  { id: "DIST-ADM-003", name: "Rahul Varma", email: "rahul.admin@example.com" },
  { id: "DIST-ADM-004", name: "Sneha Kumar", email: "sneha.admin@example.com" },
  { id: "DIST-ADM-005", name: "Vikram Rao", email: "vikram.admin@example.com" },
  { id: "DIST-ADM-006", name: "Meera Patel", email: "meera.admin@example.com" },
];

const mandalAdmins = [
  { id: "MANDAL-ADM-001", name: "Kiran Reddy", email: "kiran.admin@example.com" },
  { id: "MANDAL-ADM-002", name: "Ananya Rao", email: "ananya.admin@example.com" },
  { id: "MANDAL-ADM-003", name: "Suresh Kumar", email: "suresh.admin@example.com" },
  { id: "MANDAL-ADM-004", name: "Divya Patel", email: "divya.admin@example.com" },
  { id: "MANDAL-ADM-005", name: "Mohan Varma", email: "mohan.admin@example.com" },
  { id: "MANDAL-ADM-006", name: "Geeta Sharma", email: "geeta.admin@example.com" },
];

const villageAdmins = [
  { id: "VILLAGE-ADM-001", name: "Ravi Naidu", email: "ravi.admin@example.com" },
  { id: "VILLAGE-ADM-002", name: "Sita Devi", email: "sita.admin@example.com" },
  { id: "VILLAGE-ADM-003", name: "Manoj Reddy", email: "manoj.admin@example.com" },
  { id: "VILLAGE-ADM-004", name: "Kavya Kumar", email: "kavya.admin@example.com" },
  { id: "VILLAGE-ADM-005", name: "Prakash Rao", email: "prakash.admin@example.com" },
  { id: "VILLAGE-ADM-006", name: "Nisha Patel", email: "nisha.admin@example.com" },
];

const stateAdmins = [
  { id: "STATE-001", name: "Sravani Rao", email: "sravani.admin@example.com" },
  { id: "STATE-002", name: "Naveen Reddy", email: "naveen.admin@example.com" },
  { id: "STATE-003", name: "Lakshmi Devi", email: "lakshmi.admin@example.com" },
  { id: "STATE-004", name: "Deepa Kumar", email: "deepa.admin@example.com" },
  { id: "STATE-005", name: "Amit Patel", email: "amit.admin@example.com" },
];

const countryAdmins = [
  { id: "COUNTRY-ADM-001", name: "Anil Kumar", email: "anil.admin@example.com" },
  { id: "COUNTRY-ADM-002", name: "Meera Reddy", email: "meera.country.admin@example.com" },
];

const initialStateAdminAssignments = [
  { state: "Andhra Pradesh", adminId: "STATE-001" },
  { state: "Telangana", adminId: "STATE-002" },
  { state: "Tamil Nadu", adminId: "STATE-003" },
  { state: "Karnataka", adminId: "STATE-004" },
  { state: "Maharashtra", adminId: "STATE-005" },
];

const initialDistrictAssignments = [
  { id: "DIST-001", state: "Andhra Pradesh", district: "Nellore", adminId: "DIST-ADM-001", activity: { verifications: 2, events: 1, welfare: 1 } },
  { id: "DIST-002", state: "Andhra Pradesh", district: "Tirupati", adminId: "DIST-ADM-002", activity: { verifications: 1, events: 2, welfare: 1 } },
  { id: "DIST-003", state: "Andhra Pradesh", district: "Visakhapatnam", adminId: "DIST-ADM-003", activity: { verifications: 3, events: 2, welfare: 2 } },
  { id: "DIST-012", state: "Andhra Pradesh", district: "NTR", adminId: "DIST-ADM-001", activity: { verifications: 1, events: 1, welfare: 1 } },
  { id: "DIST-004", state: "Telangana", district: "Hyderabad", adminId: "DIST-ADM-004", activity: { verifications: 4, events: 3, welfare: 2 } },
  { id: "DIST-005", state: "Telangana", district: "Warangal", adminId: "DIST-ADM-005", activity: { verifications: 1, events: 1, welfare: 1 } },
  { id: "DIST-006", state: "Tamil Nadu", district: "Chennai", adminId: "DIST-ADM-006", activity: { verifications: 3, events: 2, welfare: 2 } },
  { id: "DIST-007", state: "Tamil Nadu", district: "Coimbatore", adminId: "DIST-ADM-002", activity: { verifications: 2, events: 1, welfare: 1 } },
  { id: "DIST-008", state: "Karnataka", district: "Bengaluru Urban", adminId: "DIST-ADM-003", activity: { verifications: 5, events: 4, welfare: 2 } },
  { id: "DIST-009", state: "Karnataka", district: "Mysuru", adminId: "DIST-ADM-004", activity: { verifications: 1, events: 1, welfare: 0 } },
  { id: "DIST-010", state: "Maharashtra", district: "Mumbai City", adminId: "DIST-ADM-005", activity: { verifications: 4, events: 3, welfare: 2 } },
  { id: "DIST-011", state: "Maharashtra", district: "Pune", adminId: "DIST-ADM-006", activity: { verifications: 2, events: 2, welfare: 1 } },
];

const initialMandalAssignments = [
  { id: "MANDAL-001", districtId: "DIST-001", mandal: "Nellore Rural", adminId: "MANDAL-ADM-001" },
  { id: "MANDAL-002", districtId: "DIST-002", mandal: "Tirupati Rural", adminId: "MANDAL-ADM-002" },
  { id: "MANDAL-003", districtId: "DIST-003", mandal: "Anandapuram", adminId: "MANDAL-ADM-003" },
  { id: "MANDAL-012", districtId: "DIST-012", mandal: "Vijayawada Rural", adminId: "MANDAL-ADM-001" },
  { id: "MANDAL-004", districtId: "DIST-004", mandal: "Secunderabad", adminId: "MANDAL-ADM-004" },
  { id: "MANDAL-005", districtId: "DIST-005", mandal: "Hanamkonda", adminId: "MANDAL-ADM-005" },
  { id: "MANDAL-006", districtId: "DIST-006", mandal: "Ambattur", adminId: "MANDAL-ADM-006" },
  { id: "MANDAL-007", districtId: "DIST-007", mandal: "Sulur", adminId: "MANDAL-ADM-002" },
  { id: "MANDAL-008", districtId: "DIST-008", mandal: "Anekal", adminId: "MANDAL-ADM-003" },
  { id: "MANDAL-009", districtId: "DIST-009", mandal: "Hunsur", adminId: "MANDAL-ADM-004" },
  { id: "MANDAL-010", districtId: "DIST-010", mandal: "Andheri", adminId: "MANDAL-ADM-005" },
  { id: "MANDAL-011", districtId: "DIST-011", mandal: "Haveli", adminId: "MANDAL-ADM-006" },
];

const initialVillageAssignments = [
  { id: "VILLAGE-001", mandalId: "MANDAL-001", village: "Venkatachalam", adminId: "VILLAGE-ADM-001", memberCount: 24 },
  { id: "VILLAGE-002", mandalId: "MANDAL-002", village: "Chandragiri", adminId: "VILLAGE-ADM-002", memberCount: 18 },
  { id: "VILLAGE-003", mandalId: "MANDAL-003", village: "Anandapuram", adminId: "VILLAGE-ADM-003", memberCount: 31 },
  { id: "VILLAGE-012", mandalId: "MANDAL-012", village: "Gannavaram", adminId: "VILLAGE-ADM-001", memberCount: 20 },
  { id: "VILLAGE-004", mandalId: "MANDAL-004", village: "Shamirpet", adminId: "VILLAGE-ADM-004", memberCount: 40 },
  { id: "VILLAGE-005", mandalId: "MANDAL-005", village: "Dharmasagar", adminId: "VILLAGE-ADM-005", memberCount: 16 },
  { id: "VILLAGE-006", mandalId: "MANDAL-006", village: "Puzhal", adminId: "VILLAGE-ADM-006", memberCount: 30 },
  { id: "VILLAGE-007", mandalId: "MANDAL-007", village: "Sulur", adminId: "VILLAGE-ADM-002", memberCount: 22 },
  { id: "VILLAGE-008", mandalId: "MANDAL-008", village: "Attibele", adminId: "VILLAGE-ADM-003", memberCount: 37 },
  { id: "VILLAGE-009", mandalId: "MANDAL-009", village: "Varuna", adminId: "VILLAGE-ADM-004", memberCount: 14 },
  { id: "VILLAGE-010", mandalId: "MANDAL-010", village: "Gorai", adminId: "VILLAGE-ADM-005", memberCount: 45 },
  { id: "VILLAGE-011", mandalId: "MANDAL-011", village: "Uruli Kanchan", adminId: "VILLAGE-ADM-006", memberCount: 28 },
];

const hierarchyMemberFirstNames = [
  "Arjun", "Priya", "Rahul", "Sneha", "Vikram", "Meera", "Kiran", "Ananya",
  "Suresh", "Divya", "Mohan", "Geeta", "Ravi", "Sita", "Manoj", "Kavya",
  "Prakash", "Nisha", "Naveen", "Lakshmi", "Deepa", "Amit", "Ramesh", "Sarika",
];
const hierarchyMemberLastNames = [
  "Reddy", "Sharma", "Varma", "Kumar", "Rao", "Patel", "Naidu", "Devi",
  "Goud", "Nair", "Chowdary", "Yadav", "Murthy", "Raju", "Gupta", "Singh",
  "Srinivas", "Babu", "Rani", "Prasad", "Joshi", "Shetty", "Menon", "Das",
];
let hierarchyMemberSequence = 0;
const hierarchyMembers = initialVillageAssignments.flatMap((village) => {
  const mandal = initialMandalAssignments.find(
    (assignment) => assignment.id === village.mandalId
  );
  const district = initialDistrictAssignments.find(
    (assignment) => assignment.id === mandal?.districtId
  );

  return Array.from({ length: village.memberCount }, (_, index) => {
    const sequence = hierarchyMemberSequence++;
    const firstName =
      hierarchyMemberFirstNames[sequence % hierarchyMemberFirstNames.length];
    const lastName =
      hierarchyMemberLastNames[
        Math.floor(sequence / hierarchyMemberFirstNames.length) %
          hierarchyMemberLastNames.length
      ];
    const id = `MEM-${String(sequence + 1).padStart(4, "0")}`;

    return {
      id,
      name: `${firstName} ${lastName}`,
      email: `member${sequence + 1}@example.com`,
      category: ["Professional", "Student", "Business"][sequence % 3],
      date: `Oct ${String((sequence % 28) + 1).padStart(2, "0")}, 2026`,
      status: sequence % 5 === 0 ? "Inactive" : "Active",
      state: district?.state ?? "",
      district: district?.district ?? "",
      mandal: mandal?.mandal ?? "",
      village: village.village,
      location: `${village.village}, ${district?.district ?? ""}, ${district?.state ?? ""}`,
    };
  });
});

export function AdminHierarchy() {
  const [districtAssignments, setDistrictAssignments] = useState(initialDistrictAssignments);
  const [mandalAssignments, setMandalAssignments] = useState(initialMandalAssignments);
  const [villageAssignments, setVillageAssignments] = useState(initialVillageAssignments);
  const [stateAdminAssignments, setStateAdminAssignments] = useState(
    initialStateAdminAssignments
  );
  const [countryAdminId, setCountryAdminId] = useState("COUNTRY-ADM-001");
  const [previewRole, setPreviewRole] = useState("main");
  const [activeSummary, setActiveSummary] = useState(null);
  const [summaryStateFilter, setSummaryStateFilter] = useState("all");
  const [summaryDistrictFilter, setSummaryDistrictFilter] = useState("all");
  const [summaryMandalFilter, setSummaryMandalFilter] = useState("all");
  const [summaryVillageFilter, setSummaryVillageFilter] = useState("all");
  const [selectedState, setSelectedState] = useState("Andhra Pradesh");
  const [selectedDistrictId, setSelectedDistrictId] = useState("DIST-001");
  const [districtFilterId, setDistrictFilterId] = useState("all");
  const [selectedMandalId, setSelectedMandalId] = useState("MANDAL-001");
  const [selectedVillageId, setSelectedVillageId] = useState("VILLAGE-001");
  const [memberMandalId, setMemberMandalId] = useState(null);
  const [memberDetailsId, setMemberDetailsId] = useState(null);
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const assignedCountryAdmin = countryAdmins.find(
    (admin) => admin.id === countryAdminId
  );

  const states = useMemo(
    () => [...new Set(districtAssignments.map((assignment) => assignment.state))].sort(),
    [districtAssignments]
  );

  const districtsInSelectedState = districtAssignments.filter(
    (assignment) => assignment.state === selectedState
  );
  const selectedDistrict =
    districtAssignments.find((assignment) => assignment.id === selectedDistrictId) ??
    districtsInSelectedState[0];
  const mandalsInSelectedDistrict = mandalAssignments.filter(
    (assignment) => assignment.districtId === selectedDistrict?.id
  );
  const selectedMandal =
    mandalAssignments.find((assignment) => assignment.id === selectedMandalId) ??
    mandalsInSelectedDistrict[0];
  const villagesInSelectedMandal = villageAssignments.filter(
    (assignment) => assignment.mandalId === selectedMandal?.id
  );
  const selectedVillage =
    villageAssignments.find((assignment) => assignment.id === selectedVillageId) ??
    villagesInSelectedMandal[0];
  const memberMandal = mandalAssignments.find(
    (assignment) => assignment.id === memberMandalId
  );
  const membersInSelectedMandal = hierarchyMembers.filter(
    (member) => member.mandal === memberMandal?.mandal
  );
  const memberCountInSelectedMandal = memberMandal
    ? villageAssignments
        .filter((village) => village.mandalId === memberMandal.id)
        .reduce((total, village) => total + village.memberCount, 0)
    : 0;
  const selectedMemberDetails = membersInSelectedMandal.find(
    (member) => member.id === memberDetailsId
  );

  const visibleDistrictAssignments = districtAssignments.filter((assignment) => {
    if (
      !["main", "country"].includes(previewRole) &&
      assignment.state !== selectedState
    ) {
      return false;
    }
    if (
      ["district", "mandal", "village"].includes(previewRole) &&
      assignment.id !== selectedDistrict?.id
    ) {
      return false;
    }
    return districtFilterId === "all" || assignment.id === districtFilterId;
  });

  const filteredDistrictAssignments = useMemo(() => {
    const query = search.trim().toLowerCase();

    return visibleDistrictAssignments.filter((district) => {
      if (!query) return true;
      const districtAdmin = districtAdmins.find((admin) => admin.id === district.adminId);
      const districtMandals = mandalAssignments.filter(
        (mandal) => mandal.districtId === district.id
      );
      const districtVillages = villageAssignments.filter((village) =>
        districtMandals.some((mandal) => mandal.id === village.mandalId)
      );
      const searchableValues = [
        district.district,
        district.state,
        districtAdmin?.name,
        districtAdmin?.email,
        ...districtMandals.flatMap((mandal) => {
          const admin = mandalAdmins.find((item) => item.id === mandal.adminId);
          return [mandal.mandal, admin?.name, admin?.email];
        }),
        ...districtVillages.flatMap((village) => {
          const admin = villageAdmins.find((item) => item.id === village.adminId);
          return [village.village, admin?.name, admin?.email];
        }),
      ];

      return searchableValues.join(" ").toLowerCase().includes(query);
    });
  }, [visibleDistrictAssignments, search, mandalAssignments, villageAssignments]);

  const updateDistrictAdmin = (districtId, adminId) => {
    const district = districtAssignments.find((item) => item.id === districtId);
    const admin = districtAdmins.find((item) => item.id === adminId);
    if (!district || !admin || !["main", "country", "state"].includes(previewRole)) return;

    setDistrictAssignments((current) =>
      current.map((item) =>
        item.id === districtId ? { ...item, adminId } : item
      )
    );
    setNotice(`${admin.name} is now assigned to ${district.district} district.`);
  };

  const updateMandalAdmin = (mandalId, adminId) => {
    const mandal = mandalAssignments.find((item) => item.id === mandalId);
    const admin = mandalAdmins.find((item) => item.id === adminId);
    if (!mandal || !admin || !["main", "country", "state", "district"].includes(previewRole)) return;

    setMandalAssignments((current) =>
      current.map((item) => (item.id === mandalId ? { ...item, adminId } : item))
    );
    setNotice(`${admin.name} is now assigned to ${mandal.mandal} mandal.`);
  };

  const updateVillageAdmin = (villageId, adminId) => {
    const village = villageAssignments.find((item) => item.id === villageId);
    const admin = villageAdmins.find((item) => item.id === adminId);
    if (!village || !admin || !["main", "country", "state", "district", "mandal"].includes(previewRole)) return;

    setVillageAssignments((current) =>
      current.map((item) => (item.id === villageId ? { ...item, adminId } : item))
    );
    setNotice(`${admin.name} is now assigned to ${village.village} village.`);
  };

  const updateStateAdmin = (state, adminId) => {
    const admin = stateAdmins.find((item) => item.id === adminId);
    if (!admin || !["main", "country"].includes(previewRole)) return;

    setStateAdminAssignments((current) =>
      current.map((assignment) =>
        assignment.state === state ? { ...assignment, adminId } : assignment
      )
    );
    setNotice(`${admin.name} is now assigned to ${state}.`);
  };

  const updateCountryAdmin = (adminId) => {
    const admin = countryAdmins.find((item) => item.id === adminId);
    if (!admin || previewRole !== "main") return;

    setCountryAdminId(adminId);
    setNotice(`${admin.name} is now assigned as Country Admin for India.`);
  };

  const handleStateChange = (state) => {
    setSelectedState(state);
    const firstDistrict = districtAssignments.find((assignment) => assignment.state === state);
    if (firstDistrict) {
      setSelectedDistrictId(firstDistrict.id);
      const firstMandal = mandalAssignments.find(
        (assignment) => assignment.districtId === firstDistrict.id
      );
      if (firstMandal) {
        setSelectedMandalId(firstMandal.id);
        const firstVillage = villageAssignments.find(
          (assignment) => assignment.mandalId === firstMandal.id
        );
        if (firstVillage) setSelectedVillageId(firstVillage.id);
      }
    }
  };

  const handleDistrictChange = (districtId) => {
    setSelectedDistrictId(districtId);
    const firstMandal = mandalAssignments.find(
      (assignment) => assignment.districtId === districtId
    );
    if (firstMandal) {
      setSelectedMandalId(firstMandal.id);
      const firstVillage = villageAssignments.find(
        (assignment) => assignment.mandalId === firstMandal.id
      );
      if (firstVillage) setSelectedVillageId(firstVillage.id);
    }
  };

  const handleMandalChange = (mandalId) => {
    setSelectedMandalId(mandalId);
    const firstVillage = villageAssignments.find(
      (assignment) => assignment.mandalId === mandalId
    );
    if (firstVillage) setSelectedVillageId(firstVillage.id);
  };

  const roleHeading =
    previewRole === "main"
      ? "Main Admin · All countries, states, districts, mandals, and villages"
      : previewRole === "country"
        ? "Country Admin · India"
        : previewRole === "state"
          ? `State Admin · ${selectedState}`
          : previewRole === "district"
            ? `District Admin · ${selectedDistrict?.district ?? selectedState}`
            : previewRole === "mandal"
              ? `Mandal Admin · ${selectedMandal?.mandal ?? selectedDistrict?.district ?? selectedState}`
              : `Village Admin · ${selectedVillage?.village ?? selectedMandal?.mandal ?? selectedState}`;
  const visibleMandals = mandalAssignments.filter((mandal) => {
    if (!visibleDistrictAssignments.some((district) => district.id === mandal.districtId)) {
      return false;
    }
    return !["mandal", "village"].includes(previewRole) ||
      mandal.id === selectedMandal?.id;
  });
  const visibleVillages = villageAssignments.filter((village) => {
    if (!visibleMandals.some((mandal) => mandal.id === village.mandalId)) return false;
    return previewRole !== "village" || village.id === selectedVillage?.id;
  });
  const memberTotal = visibleVillages.reduce(
    (total, village) => total + village.memberCount,
    0
  );
  const filteredDistrictIds = new Set(
    filteredDistrictAssignments.map((district) => district.id)
  );
  const filteredMandals = visibleMandals.filter((mandal) =>
    filteredDistrictIds.has(mandal.districtId)
  );
  const filteredMandalIds = new Set(filteredMandals.map((mandal) => mandal.id));
  const filteredVillages = visibleVillages.filter((village) =>
    filteredMandalIds.has(village.mandalId)
  );
  const totals = filteredDistrictAssignments.reduce(
    (result, assignment) => ({
      verifications: result.verifications + assignment.activity.verifications,
      events: result.events + assignment.activity.events,
      welfare: result.welfare + assignment.activity.welfare,
    }),
    { verifications: 0, events: 0, welfare: 0 }
  );
  const visibleStates = [...new Set(filteredDistrictAssignments.map((item) => item.state))];
  const districtSummaryRows = filteredDistrictAssignments.map((district) => {
    const districtMandals = filteredMandals.filter(
      (mandal) => mandal.districtId === district.id
    );
    const districtMandalIds = new Set(districtMandals.map((mandal) => mandal.id));
    const districtVillages = filteredVillages.filter((village) =>
      districtMandalIds.has(village.mandalId)
    );
    const admin = districtAdmins.find((item) => item.id === district.adminId);

    return {
      title: `${district.district} District`,
      detail: `${district.state} · District Admin: ${admin?.name ?? "Not assigned"}`,
      value: `${districtMandals.length} mandals · ${districtVillages.length} villages`,
      state: district.state,
    };
  });
  const stateSummaryRows = visibleStates.map((state) => {
    const assignment = stateAdminAssignments.find((item) => item.state === state);
    const admin = stateAdmins.find((item) => item.id === assignment?.adminId);
    const districtCount = filteredDistrictAssignments.filter(
      (district) => district.state === state
    ).length;

    return {
      title: state,
      detail: `State Admin: ${admin?.name ?? "Not assigned"}`,
      value: `${districtCount} districts`,
    };
  });
  const memberSummaryRows = visibleVillages.map((village) => {
    const mandal = mandalAssignments.find((item) => item.id === village.mandalId);
    const district = districtAssignments.find(
      (item) => item.id === mandal?.districtId
    );

    return {
      title: `${village.village} Village`,
      detail: [mandal?.mandal, district?.district, district?.state]
        .filter(Boolean)
        .join(" · "),
      value: `${village.memberCount} members`,
      state: district?.state,
      districtId: district?.id,
      district: district?.district,
      mandalId: mandal?.id,
      mandal: mandal?.mandal,
      villageId: village.id,
      village: village.village,
    };
  });
  const adminMap = new Map();
  const addScopedAdmin = (admin, role, location) => {
    if (!admin) return;
    const existing = adminMap.get(admin.id) ?? {
      title: admin.name,
      email: admin.email,
      role,
      locations: new Set(),
    };
    existing.locations.add(location);
    adminMap.set(admin.id, existing);
  };

  if (previewRole === "main") {
    adminMap.set("MAIN-ADMIN", {
      title: "Main Admin",
      email: "Organization-wide",
      role: "Main Admin",
      locations: new Set(["All locations"]),
    });
  }
  if (["main", "country"].includes(previewRole)) {
    addScopedAdmin(
      countryAdmins.find((admin) => admin.id === countryAdminId),
      "Country Admin",
      "India"
    );
  }
  for (const state of new Set(visibleDistrictAssignments.map((district) => district.state))) {
    const assignment = stateAdminAssignments.find((item) => item.state === state);
    addScopedAdmin(
      stateAdmins.find((admin) => admin.id === assignment?.adminId),
      "State Admin",
      state
    );
  }
  for (const district of visibleDistrictAssignments) {
    addScopedAdmin(
      districtAdmins.find((admin) => admin.id === district.adminId),
      "District Admin",
      district.district
    );
  }
  for (const mandal of visibleMandals) {
    addScopedAdmin(
      mandalAdmins.find((admin) => admin.id === mandal.adminId),
      "Mandal Admin",
      mandal.mandal
    );
  }
  for (const village of visibleVillages) {
    addScopedAdmin(
      villageAdmins.find((admin) => admin.id === village.adminId),
      "Village Admin",
      village.village
    );
  }
  const adminSummaryRows = [...adminMap.values()].map((admin) => ({
    title: admin.title,
    detail: `${admin.role} · ${admin.email} · ${[...admin.locations].join(", ")}`,
    value: admin.role,
  }));
  const activitySummaryRows = (activity, label) =>
    filteredDistrictAssignments.map((district) => ({
      title: `${district.district} District`,
      detail: district.state,
      value: `${district.activity[activity]} ${label}`,
    }));
  const summaryDetails = {
    states: {
      title: "States in scope",
      description: "State administrators and district coverage in the current scope.",
      rows: stateSummaryRows,
    },
    districts: {
      title: "Districts in scope",
      description: "District admin assignments and the mandals and villages below them.",
      rows: districtSummaryRows,
    },
    members: {
      title: "Member totals by village",
      description: "Demo member totals for villages included in the selected admin scope.",
      rows: memberSummaryRows,
    },
    verifications: {
      title: "Pending profile verifications by district",
      description: "Sample verification counts across districts in the current scope.",
      rows: activitySummaryRows("verifications", "pending"),
    },
    events: {
      title: "Upcoming events by district",
      description: "Sample event counts across districts in the current scope.",
      rows: activitySummaryRows("events", "events"),
    },
    welfare: {
      title: "Open welfare requests by district",
      description: "Sample welfare request counts across districts in the current scope.",
      rows: activitySummaryRows("welfare", "requests"),
    },
    admins: {
      title: "Admins in hierarchy",
      description: "Administrators assigned to locations in the current admin scope.",
      rows: adminSummaryRows,
    },
  };
  const summaryStateRows =
    activeSummary === "districts"
      ? districtSummaryRows
      : activeSummary === "members"
        ? memberSummaryRows
        : [];
  const summaryStateOptions = [
    ...new Set(summaryStateRows.map((row) => row.state).filter(Boolean)),
  ].sort();
  const memberRowsByState = memberSummaryRows.filter(
    (row) => summaryStateFilter === "all" || row.state === summaryStateFilter
  );
  const summaryDistrictOptions = [
    ...new Map(
      memberRowsByState.map((row) => [row.districtId, row.district])
    ).entries(),
  ]
    .filter(([value, label]) => value && label)
    .map(([value, label]) => ({ value, label }))
    .sort((left, right) => left.label.localeCompare(right.label));
  const memberRowsByDistrict = memberRowsByState.filter(
    (row) =>
      summaryDistrictFilter === "all" || row.districtId === summaryDistrictFilter
  );
  const summaryMandalOptions = [
    ...new Map(
      memberRowsByDistrict.map((row) => [row.mandalId, row.mandal])
    ).entries(),
  ]
    .filter(([value, label]) => value && label)
    .map(([value, label]) => ({ value, label }))
    .sort((left, right) => left.label.localeCompare(right.label));
  const memberRowsByMandal = memberRowsByDistrict.filter(
    (row) => summaryMandalFilter === "all" || row.mandalId === summaryMandalFilter
  );
  const summaryVillageOptions = [
    ...new Map(
      memberRowsByMandal.map((row) => [row.villageId, row.village])
    ).entries(),
  ]
    .filter(([value, label]) => value && label)
    .map(([value, label]) => ({ value, label }))
    .sort((left, right) => left.label.localeCompare(right.label));
  const activeSummaryRows = activeSummary
    ? summaryDetails[activeSummary].rows.filter((row) => {
        if (activeSummary === "districts") {
          return summaryStateFilter === "all" || row.state === summaryStateFilter;
        }
        if (activeSummary !== "members") return true;
        return (
          (summaryStateFilter === "all" || row.state === summaryStateFilter) &&
          (summaryDistrictFilter === "all" ||
            row.districtId === summaryDistrictFilter) &&
          (summaryMandalFilter === "all" || row.mandalId === summaryMandalFilter) &&
          (summaryVillageFilter === "all" || row.villageId === summaryVillageFilter)
        );
      })
    : [];
  const selectedSummaryDistrict = districtAssignments.find(
    (district) => district.id === summaryDistrictFilter
  );
  const selectedSummaryMandal = mandalAssignments.find(
    (mandal) => mandal.id === summaryMandalFilter
  );
  const selectedSummaryVillage = villageAssignments.find(
    (village) => village.id === summaryVillageFilter
  );
  const hasMemberLocationFilter = [
    summaryStateFilter,
    summaryDistrictFilter,
    summaryMandalFilter,
    summaryVillageFilter,
  ].some((value) => value !== "all");
  const summaryMembers = hierarchyMembers.filter(
    (member) =>
      (summaryStateFilter === "all" || member.state === summaryStateFilter) &&
      (summaryDistrictFilter === "all" ||
        member.district === selectedSummaryDistrict?.district) &&
      (summaryMandalFilter === "all" ||
        member.mandal === selectedSummaryMandal?.mandal) &&
      (summaryVillageFilter === "all" ||
        member.village === selectedSummaryVillage?.village)
  );
  const summaryMemberLocation =
    selectedSummaryVillage?.village ??
    selectedSummaryMandal?.mandal ??
    selectedSummaryDistrict?.district ??
    (summaryStateFilter !== "all" ? summaryStateFilter : "selected location");
  const toggleSummary = (key) => {
    if (activeSummary === key) {
      setActiveSummary(null);
      return;
    }
    setSummaryStateFilter("all");
    setSummaryDistrictFilter("all");
    setSummaryMandalFilter("all");
    setSummaryVillageFilter("all");
    setActiveSummary(key);
  };
  const managementAreas = [
    { label: "Members & approvals", path: "/admin/members", icon: Users },
    { label: "Profile verifications", path: "/admin/verification", icon: ShieldCheck },
    { label: "Event management", path: "/admin/content", icon: CalendarDays },
    { label: "Welfare requests", path: "/admin/welfare", icon: HandHeart },
    { label: "Payments", path: "/admin/payments", icon: CreditCard },
    { label: "Communications", path: "/admin/communications", icon: MessageSquare },
  ];

  return (
    <AdminShell
      title="Admin Hierarchy"
      description="Preview and assign administrators across the country, state, district, mandal, and village hierarchy"
      icon={MapPin}
    >
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          Administration overview
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
        Main Admin → Country Admin → State Admin → District Admin → Mandal Admin → Village Admin
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Review activity across the organization or preview and assign administrators
          at each level of the local administration hierarchy.
        </p>
      </div>

      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <label>
            <span className="mb-2 block text-sm font-semibold text-slate-700">
              Preview role
            </span>
            <select
              value={previewRole}
              onChange={(event) => {
                setPreviewRole(event.target.value);
                setDistrictFilterId("all");
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
            >
              <option value="main">Main Admin</option>
              <option value="country">Country Admin</option>
              <option value="state">State Admin</option>
              <option value="district">District Admin</option>
              <option value="mandal">Mandal Admin</option>
              <option value="village">Village Admin</option>
            </select>
          </label>
          {["main", "country"].includes(previewRole) && (
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Filter by district
              </span>
              <select
                aria-label="Filter by district"
                value={districtFilterId}
                onChange={(event) => setDistrictFilterId(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
              >
                <option value="all">All districts</option>
                {districtAssignments.map((assignment) => (
                  <option key={assignment.id} value={assignment.id}>
                    {assignment.district} · {assignment.state}
                  </option>
                ))}
              </select>
            </label>
          )}
          {["state", "district", "mandal", "village"].includes(previewRole) && (
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                State
              </span>
              <select
                value={selectedState}
                onChange={(event) => {
                  setDistrictFilterId("all");
                  handleStateChange(event.target.value);
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
              >
                {states.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </label>
          )}
          {["district", "mandal", "village"].includes(previewRole) && (
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                District
              </span>
              <select
                value={selectedDistrict?.id ?? ""}
                onChange={(event) => handleDistrictChange(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
              >
                {districtsInSelectedState.map((assignment) => (
                  <option key={assignment.id} value={assignment.id}>
                    {assignment.district}
                  </option>
                ))}
              </select>
            </label>
          )}
          {["mandal", "village"].includes(previewRole) && (
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Mandal
              </span>
              <select
                value={selectedMandal?.id ?? ""}
                onChange={(event) => handleMandalChange(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
              >
                {mandalsInSelectedDistrict.map((assignment) => (
                  <option key={assignment.id} value={assignment.id}>
                    {assignment.mandal}
                  </option>
                ))}
              </select>
            </label>
          )}
          {previewRole === "village" && (
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-700">
                Village
              </span>
              <select
                value={selectedVillage?.id ?? ""}
                onChange={(event) => setSelectedVillageId(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700 outline-none focus:border-indigo-400"
              >
                {villagesInSelectedMandal.map((assignment) => (
                  <option key={assignment.id} value={assignment.id}>
                    {assignment.village}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <div className="mt-4 rounded-xl bg-indigo-50 px-4 py-3">
          <p className="font-semibold text-indigo-900">{roleHeading}</p>
          <p className="mt-1 text-xs leading-5 text-indigo-800/80">
            {previewRole === "main"
              ? "Oversees all countries, states, districts, mandals, villages, and platform activity."
              : previewRole === "country"
                ? "Oversees India, assigns State Admins, and manages country-wide activity."
                : previewRole === "state"
                  ? "Oversees this state, its districts, mandals, villages, and state-level activity."
                  : previewRole === "district"
                    ? "Oversees this district, its mandals, villages, and district-level activity."
                    : previewRole === "mandal"
                      ? "Oversees this mandal, its villages, and mandal-level activity."
                      : "Oversees this village and village-level activity."}
          </p>
        </div>
      </section>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard
          label="States in scope"
          value={visibleStates.length.toString()}
          note={previewRole === "main" ? "Organization-wide view" : "Based on selected role"}
          icon={MapPin}
          tone="indigo"
          onClick={() => toggleSummary("states")}
          isActive={activeSummary === "states"}
        />
        <MetricCard
          label="Districts in scope"
          value={filteredDistrictAssignments.length.toString()}
          note={`${filteredMandals.length} mandals and ${filteredVillages.length} villages`}
          icon={Building2}
          tone="violet"
          onClick={() => toggleSummary("districts")}
          isActive={activeSummary === "districts"}
        />
        <MetricCard
          label="Total members"
          value={memberTotal.toString()}
          note="Demo total for the selected admin location"
          icon={Users}
          tone="amber"
          onClick={() => toggleSummary("members")}
          isActive={activeSummary === "members"}
        />
        <MetricCard
        label="Pending profile verifications"
          value={totals.verifications.toString()}
          note="Sample identity review queue"
          icon={ShieldCheck}
          tone="sky"
          onClick={() => toggleSummary("verifications")}
          isActive={activeSummary === "verifications"}
        />
        <MetricCard
          label="Upcoming events"
          value={totals.events.toString()}
          note="Sample events across visible districts"
          icon={CalendarDays}
          tone="emerald"
          onClick={() => toggleSummary("events")}
          isActive={activeSummary === "events"}
        />
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Open welfare requests"
          value={totals.welfare.toString()}
          note="Sample requests needing attention"
          icon={HandHeart}
          tone="rose"
          onClick={() => toggleSummary("welfare")}
          isActive={activeSummary === "welfare"}
        />
        <MetricCard
          label="Admins in hierarchy"
          value={adminSummaryRows.length.toString()}
          note={previewRole === "main"
            ? "Main, state, district, mandal, and village admins"
            : "Admins assigned within selected location scope"}
          icon={UserCheck}
          tone="emerald"
          onClick={() => toggleSummary("admins")}
          isActive={activeSummary === "admins"}
        />
      </div>

      {activeSummary && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveSummary(null);
          }}
        >
          <section
            id="hierarchy-summary-details"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hierarchy-summary-title"
            className="my-auto max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 id="hierarchy-summary-title" className="font-bold text-slate-900">
                    {summaryDetails[activeSummary].title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {summaryDetails[activeSummary].description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSummary(null)}
                  aria-label="Close summary details"
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>
              {activeSummary === "members" ? (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                    State
                    <select
                      value={summaryStateFilter}
                      onChange={(event) => {
                        setSummaryStateFilter(event.target.value);
                        setSummaryDistrictFilter("all");
                        setSummaryMandalFilter("all");
                        setSummaryVillageFilter("all");
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-indigo-400"
                    >
                      <option value="all">All states</option>
                      {summaryStateOptions.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                    District
                    <select
                      value={summaryDistrictFilter}
                      onChange={(event) => {
                        setSummaryDistrictFilter(event.target.value);
                        setSummaryMandalFilter("all");
                        setSummaryVillageFilter("all");
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-indigo-400"
                    >
                      <option value="all">All districts</option>
                      {summaryDistrictOptions.map((district) => (
                        <option key={district.value} value={district.value}>
                          {district.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                    Mandal
                    <select
                      value={summaryMandalFilter}
                      onChange={(event) => {
                        setSummaryMandalFilter(event.target.value);
                        setSummaryVillageFilter("all");
                      }}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-indigo-400"
                    >
                      <option value="all">All mandals</option>
                      {summaryMandalOptions.map((mandal) => (
                        <option key={mandal.value} value={mandal.value}>
                          {mandal.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                    Village
                    <select
                      value={summaryVillageFilter}
                      onChange={(event) => setSummaryVillageFilter(event.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-indigo-400"
                    >
                      <option value="all">All villages</option>
                      {summaryVillageOptions.map((village) => (
                        <option key={village.value} value={village.value}>
                          {village.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ) : activeSummary === "districts" ? (
                <label className="flex max-w-xs flex-col gap-1 text-xs font-semibold text-slate-600">
                  Filter by state
                  <select
                    value={summaryStateFilter}
                    onChange={(event) => setSummaryStateFilter(event.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700 outline-none focus:border-indigo-400"
                  >
                    <option value="all">All states</option>
                    {summaryStateOptions.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
            </div>
            {activeSummaryRows.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {activeSummaryRows.map((row, index) => {
                  const isMemberSummary = activeSummary === "members";
                  const SummaryRow = isMemberSummary ? "button" : "article";

                  return (
                    <SummaryRow
                      key={`${row.title}-${index}`}
                      type={isMemberSummary ? "button" : undefined}
                      onClick={
                        isMemberSummary
                          ? () => {
                              setSummaryStateFilter(row.state ?? "all");
                              setSummaryDistrictFilter(row.districtId ?? "all");
                              setSummaryMandalFilter(row.mandalId ?? "all");
                              setSummaryVillageFilter(row.villageId ?? "all");
                            }
                          : undefined
                      }
                      className={`flex w-full items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 text-left ${
                        isMemberSummary
                          ? "transition hover:border-indigo-200 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                          : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800">{row.title}</p>
                        <p className="mt-1 break-words text-xs leading-5 text-slate-500">
                          {row.detail}
                        </p>
                      </div>
                      <p className="shrink-0 text-right text-xs font-bold text-indigo-700">
                        {row.value}
                      </p>
                    </SummaryRow>
                  );
                })}
              </div>
            ) : (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                {summaryStateFilter !== "all"
                  ? `No records are available for ${summaryStateFilter}.`
                  : "No records are available in this admin scope."}
              </p>
            )}
            {activeSummary === "members" && hasMemberLocationFilter && (
              <section className="mt-5 rounded-xl border border-slate-200 p-4">
                <div className="mb-3">
                  <h4 className="font-bold text-slate-900">
                    Members in {summaryMemberLocation}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    {summaryMembers.length} matching demo member records
                  </p>
                </div>
                {summaryMembers.length > 0 ? (
                  <div className="divide-y divide-slate-100 rounded-xl border border-slate-100">
                    {summaryMembers.map((member) => {
                      const memberMandalAssignment = mandalAssignments.find(
                        (mandal) => mandal.mandal === member.mandal
                      );

                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => {
                            setMemberMandalId(memberMandalAssignment?.id ?? null);
                            setMemberDetailsId(member.id);
                          }}
                          className="flex w-full items-center gap-3 p-3 text-left transition hover:bg-indigo-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-700">
                            {member.name.split(" ").map((part) => part[0]).join("")}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-slate-900">
                              {member.name}
                            </span>
                            <span className="mt-1 block truncate text-xs text-slate-500">
                              {member.id} · {member.village}, {member.district}
                            </span>
                          </span>
                          <ChevronRight size={17} className="shrink-0 text-slate-400" />
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                    No sample member records are available for this location.
                  </p>
                )}
              </section>
            )}
            <p className="mt-4 text-xs text-slate-400">
              These are demo summaries; connect live records to show production data.
              Click a village or select a location to view matching member records.
            </p>
          </section>
        </div>
      )}

      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5">
          <h3 className="font-bold text-slate-900">Administration assignments</h3>
          <p className="mt-1 text-sm text-slate-500">
            Main Admin assigns Country Admins; Country Admins assign State Admins;
            State Admins assign District Admins; District Admins assign Mandal Admins;
            Mandal Admins assign Village Admins. Select a mandal to view its member records.
          </p>
        </div>
        <div className="space-y-4">
          {["main", "country"].includes(previewRole) && (
            <article className="overflow-hidden rounded-xl border border-indigo-200">
              <div className="flex flex-col justify-between gap-3 bg-indigo-50/70 p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-bold text-slate-900">India</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Country-wide administration · {visibleStates.length} states in view
                  </p>
                </div>
                {previewRole === "main" ? (
                  <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600 sm:min-w-72">
                    Country Admin
                    <select
                      value={countryAdminId}
                      onChange={(event) => updateCountryAdmin(event.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-700"
                    >
                      {countryAdmins.map((admin) => (
                        <option key={admin.id} value={admin.id}>
                          {admin.name} · {admin.email}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <div className="text-sm">
                    <p className="text-xs font-semibold text-slate-500">Country Admin</p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {assignedCountryAdmin?.name ?? "Not assigned"}
                    </p>
                  </div>
                )}
              </div>
            </article>
          )}
          {visibleStates.map((state) => {
            const stateAdminAssignment = stateAdminAssignments.find(
              (item) => item.state === state
            );
            const stateAdmin = stateAdmins.find(
              (item) => item.id === stateAdminAssignment?.adminId
            );
            const stateDistricts = filteredDistrictAssignments.filter(
              (item) => item.state === state
            );

            return (
              <article
                key={state}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <div className="flex flex-col justify-between gap-3 bg-slate-50 p-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-bold text-slate-900">{state}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {stateDistricts.length} {stateDistricts.length === 1 ? "district" : "districts"} in view
                    </p>
                  </div>
                  {["main", "country"].includes(previewRole) ? (
                    <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600 sm:min-w-72">
                      State Admin
                      <select
                        value={stateAdminAssignment?.adminId ?? ""}
                        onChange={(event) =>
                          updateStateAdmin(state, event.target.value)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-700"
                      >
                        {stateAdmins.map((admin) => (
                          <option key={admin.id} value={admin.id}>
                            {admin.name} · {admin.email}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : (
                    <div className="text-sm">
                      <p className="text-xs font-semibold text-slate-500">State Admin</p>
                      <p className="mt-1 font-semibold text-slate-800">
                        {stateAdmin?.name ?? "Not assigned"}
                      </p>
                    </div>
                  )}
                </div>
                <div className="space-y-3 p-4">
                  {stateDistricts.map((district) => {
                    const districtAdmin = districtAdmins.find(
                      (admin) => admin.id === district.adminId
                    );
                    const districtMandals = filteredMandals.filter(
                      (mandal) => mandal.districtId === district.id
                    );
                    const districtMandalIds = mandalAssignments
                      .filter((mandal) => mandal.districtId === district.id)
                      .map((mandal) => mandal.id);
                    const districtMemberTotal = villageAssignments
                      .filter((village) => districtMandalIds.includes(village.mandalId))
                      .reduce((total, village) => total + village.memberCount, 0);

                    return (
                      <article key={district.id} className="rounded-xl border border-slate-200">
                        <div className="grid gap-4 border-b border-slate-100 bg-slate-50 p-4 md:grid-cols-[minmax(150px,0.7fr)_minmax(230px,1fr)_1fr] md:items-center">
                          <div>
                            <p className="text-sm font-bold text-slate-800">{district.district} District</p>
                            <p className="mt-1 text-xs text-slate-400">{district.id}</p>
                          </div>
                          <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                            District Admin
                            {["main", "country", "state"].includes(previewRole) ? (
                              <select
                                value={district.adminId}
                                onChange={(event) =>
                                  updateDistrictAdmin(district.id, event.target.value)
                                }
                                className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-normal text-slate-700"
                              >
                                {districtAdmins.map((admin) => (
                                  <option key={admin.id} value={admin.id}>
                                    {admin.name} · {admin.email}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span className="text-sm font-normal text-slate-700">
                                {districtAdmin?.name ?? "Not assigned"}
                              </span>
                            )}
                          </label>
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {[
                              ["Total members", districtMemberTotal],
                              ["Verifications", district.activity.verifications],
                              ["Events", district.activity.events],
                              ["Welfare", district.activity.welfare],
                            ].map(([label, count]) => (
                              <div key={label} className="rounded-lg bg-white px-3 py-2">
                                <p className="text-[10px] text-slate-500">{label}</p>
                                <p className="mt-1 text-sm font-bold text-slate-800">{count}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-3 p-3 sm:p-4">
                          {districtMandals.map((mandal) => {
                            const mandalAdmin = mandalAdmins.find(
                              (admin) => admin.id === mandal.adminId
                            );
                            const mandalVillages = filteredVillages.filter(
                              (village) => village.mandalId === mandal.id
                            );
                            const mandalMemberTotal = villageAssignments
                              .filter((village) => village.mandalId === mandal.id)
                              .reduce((total, village) => total + village.memberCount, 0);

                            return (
                              <div key={mandal.id} className="rounded-lg border border-indigo-100 p-3">
                                <div className="grid gap-3 lg:grid-cols-[minmax(150px,0.7fr)_minmax(200px,1fr)_140px] lg:items-center">
                                  <div>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setMemberMandalId(mandal.id);
                                        setMemberDetailsId(null);
                                      }}
                                      className="text-left text-sm font-semibold text-indigo-700 hover:text-indigo-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                                    >
                                      {mandal.mandal} Mandal
                                    </button>
                                    <p className="mt-1 text-xs text-slate-400">{mandal.id}</p>
                                  </div>
                                  <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                                    Mandal Admin
                                    {["main", "country", "state", "district"].includes(previewRole) ? (
                                      <select
                                        value={mandal.adminId}
                                        onChange={(event) =>
                                          updateMandalAdmin(mandal.id, event.target.value)
                                        }
                                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700"
                                      >
                                        {mandalAdmins.map((admin) => (
                                          <option key={admin.id} value={admin.id}>
                                            {admin.name} · {admin.email}
                                          </option>
                                        ))}
                                      </select>
                                    ) : (
                                      <span className="text-sm font-normal text-slate-700">
                                        {mandalAdmin?.name ?? "Not assigned"}
                                      </span>
                                    )}
                                  </label>
                                  <div className="rounded-lg border border-indigo-100 bg-white px-3 py-2">
                                    <p className="text-[10px] text-slate-500">Total members</p>
                                    <p className="mt-1 text-sm font-bold text-slate-800">{mandalMemberTotal}</p>
                                  </div>
                                </div>
                                <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                                  {mandalVillages.map((village) => {
                                    const villageAdmin = villageAdmins.find(
                                      (admin) => admin.id === village.adminId
                                    );

                                    return (
                                      <div
                                        key={village.id}
                                        className="grid gap-3 rounded-lg bg-slate-50 p-3 lg:grid-cols-[minmax(150px,0.7fr)_minmax(200px,1fr)_140px] lg:items-center"
                                      >
                                        <div>
                                          <p className="text-sm font-medium text-slate-700">
                                            {village.village} Village
                                          </p>
                                          <p className="mt-1 text-xs text-slate-400">{village.id}</p>
                                        </div>
                                        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                                          Village Admin
                                          {["main", "country", "state", "district", "mandal"].includes(previewRole) ? (
                                            <select
                                              value={village.adminId}
                                              onChange={(event) =>
                                                updateVillageAdmin(village.id, event.target.value)
                                              }
                                              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal text-slate-700"
                                            >
                                              {villageAdmins.map((admin) => (
                                                <option key={admin.id} value={admin.id}>
                                                  {admin.name} · {admin.email}
                                                </option>
                                              ))}
                                            </select>
                                          ) : (
                                            <span className="text-sm font-normal text-slate-700">
                                              {villageAdmin?.name ?? "Not assigned"}
                                            </span>
                                          )}
                                        </label>
                                        <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                                          <p className="text-[10px] text-slate-500">Total members</p>
                                          <p className="mt-1 text-sm font-bold text-slate-800">{village.memberCount}</p>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {memberMandal && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setMemberMandalId(null);
              setMemberDetailsId(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="hierarchy-member-dialog-title"
            className="my-auto max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                {selectedMemberDetails && (
                  <button
                    type="button"
                    onClick={() => setMemberDetailsId(null)}
                    className="mb-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    Back to {memberMandal.mandal} members
                  </button>
                )}
                <h3
                  id="hierarchy-member-dialog-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {selectedMemberDetails?.name ?? `${memberMandal.mandal} members`}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedMemberDetails
                    ? selectedMemberDetails.location
                    : `Total members: ${memberCountInSelectedMandal}. Showing ${membersInSelectedMandal.length} available demo records for ${memberMandal.mandal} Mandal.`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMemberMandalId(null);
                  setMemberDetailsId(null);
                }}
                aria-label="Close member details"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
              >
                <X size={20} />
              </button>
            </div>

            {selectedMemberDetails ? (
              <dl className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Member ID", selectedMemberDetails.id],
                  ["Email", selectedMemberDetails.email],
                  ["Category", selectedMemberDetails.category],
                  ["Status", selectedMemberDetails.status],
                  ["Applied", selectedMemberDetails.date],
                  ["State", selectedMemberDetails.state],
                  ["District", selectedMemberDetails.district],
                  ["Mandal", selectedMemberDetails.mandal],
                  ["Village", selectedMemberDetails.village],
                  ["Location", selectedMemberDetails.location],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-3"
                  >
                    <dt className="text-xs font-semibold text-slate-500">{label}</dt>
                    <dd className="mt-1 break-words text-sm font-medium text-slate-800">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : membersInSelectedMandal.length > 0 ? (
              <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                {membersInSelectedMandal.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setMemberDetailsId(member.id)}
                    className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-indigo-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
                      {member.name.split(" ").map((part) => part[0]).join("")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900">
                        {member.name}
                      </span>
                      <span className="mt-1 block truncate text-xs text-slate-500">
                        {member.category} · {member.village}, {member.district}
                      </span>
                    </span>
                    <ChevronRight size={18} className="shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                No sample member records are available for this mandal.
              </p>
            )}
            <p className="mt-4 text-xs leading-5 text-slate-400">
              Member details are from the current demo records.
            </p>
          </section>
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-bold text-slate-900">Management areas</h3>
              <p className="mt-1 text-sm text-slate-500">
                Admin work areas shown for the selected scope.
              </p>
            </div>
            <label className="relative block sm:w-80">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search district, mandal, village, or admin..."
                aria-label="Search visible locations and admins"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />
            </label>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Showing {filteredDistrictAssignments.length} of {visibleDistrictAssignments.length} districts in this role’s scope
          </p>
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
          {managementAreas.map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon size={19} />
              </span>
              <span className="min-w-0 flex-1 text-sm font-semibold text-slate-800">
                {label}
              </span>
              <ChevronRight size={17} className="text-slate-400" />
            </Link>
          ))}
        </div>
        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
          <p className="text-xs leading-5 text-slate-500">
            Member totals are demo values and should be replaced with live member
            records when connected. Other activity counts and role previews are
            illustrative, and admin module records are not yet filtered by role or location.
          </p>
        </div>
      </section>

      {notice && (
        <div
          role="status"
          className="mt-5 flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4 text-sm text-indigo-800"
        >
          <CheckCircle2 size={18} />
          <p>{notice}</p>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss notice"
            className="ml-auto text-indigo-500 hover:text-indigo-800"
          >
            <X size={17} />
          </button>
        </div>
      )}
    </AdminShell>
  );
}

const reportLabelsByPeriod = {
  "7 days": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  "30 days": ["Week 1", "Week 2", "Week 3", "Week 4"],
  "90 days": ["Month 1", "Month 2", "Month 3"],
  "12 months": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

const reportValuesByPeriod = {
  memberGrowth: {
    "7 days": [2450, 2454, 2458, 2463, 2468, 2477, 2486],
    "30 days": [2204, 2270, 2372, 2486],
    "90 days": [1560, 2050, 2486],
    "12 months": [860, 980, 1100, 1250, 1430, 1580, 1740, 1920, 2070, 2230, 2380, 2486],
  },
  engagement: {
    "7 days": [55, 57, 59, 61, 64, 66, 68.4],
    "30 days": [61, 64.5, 66.1, 68.4],
    "90 days": [55, 62, 68.4],
    "12 months": [44, 47, 49, 52, 54, 56, 58, 60, 62, 65, 66, 68.4],
  },
  content: {
    "7 days": [3, 5, 4, 7, 6, 9, 14],
    "30 days": [8, 10, 12, 18],
    "90 days": [12, 16, 20],
    "12 months": [1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7],
  },
  transactions: {
    "7 days": [38, 42, 45, 43, 51, 48, 57],
    "30 days": [71, 78, 82, 93],
    "90 days": [95, 108, 121],
    "12 months": [18, 20, 22, 23, 24, 25, 26, 27, 28, 30, 39, 42],
  },
};

function ReportGraph({ report }) {
  const width = 720;
  const height = 320;
  const padding = { top: 20, right: 20, bottom: 46, left: 58 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const seriesValues = report.series.map((point) => point.value);
  const minValue =
    report.chartType === "line" && report.unit !== "%"
      ? Math.floor(Math.min(...seriesValues) * 0.9)
      : 0;
  const maxValue =
    report.unit === "%"
      ? 100
      : Math.ceil(Math.max(...seriesValues) * 1.1);
  const valueRange = maxValue - minValue;
  const baseline = padding.top + plotHeight;
  const points = report.series.map((point, index) => ({
    ...point,
    x: padding.left + ((index + 0.5) / report.series.length) * plotWidth,
    y:
      padding.top +
      plotHeight -
      ((point.value - minValue) / valueRange) * plotHeight,
  }));
  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${baseline} L ${points[0].x} ${baseline} Z`
      : "";
  const barWidth = Math.min(34, (plotWidth / report.series.length) * 0.55);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-semibold text-slate-800">{report.chartTitle}</h4>
        <p className="text-xs text-slate-500">{report.period} · demo data</p>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${report.chartTitle} graph for ${report.period}`}
        className="h-auto w-full"
      >
        {[0, 1, 2, 3, 4].map((tick) => {
          const value = minValue + (valueRange / 4) * tick;
          const y =
            padding.top + plotHeight - ((value - minValue) / valueRange) * plotHeight;

          return (
            <g key={tick}>
              <line
                x1={padding.left}
                x2={width - padding.right}
                y1={y}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray={tick === 0 ? undefined : "4 4"}
              />
              <text
                x={padding.left - 10}
                y={y + 4}
                fill="#64748b"
                fontSize="11"
                textAnchor="end"
              >
                {report.unit === "%"
                  ? `${Math.round(value)}%`
                  : Math.round(value).toLocaleString()}
              </text>
            </g>
          );
        })}
        {report.chartType === "line" ? (
          <>
            <path d={areaPath} fill={report.color} fillOpacity="0.1" />
            <path
              d={linePath}
              fill="none"
              stroke={report.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.map((point) => (
              <circle
                key={point.label}
                cx={point.x}
                cy={point.y}
                r="4"
                fill="white"
                stroke={report.color}
                strokeWidth="2.5"
              >
                <title>{`${point.label}: ${point.value.toLocaleString()} ${report.unit}`}</title>
              </circle>
            ))}
          </>
        ) : (
          points.map((point) => (
            <rect
              key={point.label}
              x={point.x - barWidth / 2}
              y={point.y}
              width={barWidth}
              height={baseline - point.y}
              rx="5"
              fill={report.color}
            >
              <title>{`${point.label}: ${point.value.toLocaleString()} ${report.unit}`}</title>
            </rect>
          ))
        )}
        {points.map((point) => (
          <text
            key={`${point.label}-axis`}
            x={point.x}
            y={height - 15}
            fill="#64748b"
            fontSize="11"
            textAnchor="middle"
          >
            {point.label}
          </text>
        ))}
      </svg>
    </div>
  );
}

export function ReportsSettings() {
  const [period, setPeriod] = useState("30 days");
  const [notifications, setNotifications] = useState(true);
  const [digest, setDigest] = useState(false);
  const [notice, setNotice] = useState("");
  const [activeReport, setActiveReport] = useState(null);
  const reportCards = [
    {
      id: "memberGrowth",
      label: "Member growth",
      value: "+12.8%",
      note: `Illustrative trend · ${period}`,
      icon: TrendingUp,
      tone: "emerald",
      chartTitle: "Total members",
      unit: "members",
      chartType: "line",
      color: "#059669",
      summary: "Change in registered member count over time.",
    },
    {
      id: "engagement",
      label: "Engagement",
      value: "68.4%",
      note: `Sample engagement · ${period}`,
      icon: Users,
      tone: "indigo",
      chartTitle: "Engagement rate",
      unit: "%",
      chartType: "line",
      color: "#4f46e5",
      summary: "Illustrative share of members engaging with community activity.",
    },
    {
      id: "content",
      label: "Content published",
      value: "48",
      note: `Illustrative count · ${period}`,
      icon: FileText,
      tone: "violet",
      chartTitle: "Published content",
      unit: "posts",
      chartType: "bar",
      color: "#7c3aed",
      summary: "Sample posts and announcements published during the selected period.",
    },
    {
      id: "transactions",
      label: "Transactions",
      value: "324",
      note: `Sample transaction count · ${period}`,
      icon: CreditCard,
      tone: "sky",
      chartTitle: "Transactions",
      unit: "transactions",
      chartType: "bar",
      color: "#0284c7",
      summary: "Illustrative transaction volume across the selected period.",
    },
  ].map((report) => {
    const series = reportValuesByPeriod[report.id][period].map((value, index) => ({
      label: reportLabelsByPeriod[period][index],
      value,
    }));
    const memberGrowthValue =
      report.id === "memberGrowth"
        ? `+${(
            ((series[series.length - 1].value - series[0].value) /
              series[0].value) *
            100
          ).toFixed(1)}%`
        : report.value;

    return {
      ...report,
      value: memberGrowthValue,
      period,
      series,
    };
  });
  const selectedReport = reportCards.find((report) => report.id === activeReport);

  return (
    <AdminShell
      title="Reports & Settings"
      description="Review platform reporting and administrative preferences"
      icon={BarChart3}
    >
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
          Insights & configuration
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Reports & platform settings
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Review illustrative platform metrics and configure local demo preferences.
        </p>
      </div>

      <section className="mb-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-slate-900">Platform overview</h3>
            <p className="mt-1 text-sm text-slate-500">
              Sample reporting data — not connected to live analytics.
            </p>
          </div>
          <select
            aria-label="Report period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-400"
          >
            <option>7 days</option>
            <option>30 days</option>
            <option>90 days</option>
            <option>12 months</option>
          </select>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {reportCards.map((report) => (
            <MetricCard
              key={report.id}
              label={report.label}
              value={report.value}
              note={report.note}
              icon={report.icon}
              tone={report.tone}
              onClick={() => setActiveReport(report.id)}
              isActive={activeReport === report.id}
              actionLabel="Click to view report"
              activeLabel="Report open"
              controlsId="reports-chart-dialog"
            />
          ))}
        </div>

        {selectedReport && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveReport(null);
            }}
          >
            <section
              id="reports-chart-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="reports-chart-title"
              className="my-auto max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3 id="reports-chart-title" className="text-lg font-bold text-slate-900">
                    {selectedReport.label} report
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedReport.summary} Period: {period}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReport(null)}
                  aria-label="Close report"
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="mb-4 flex items-end justify-between gap-3 rounded-xl bg-slate-50 p-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">{selectedReport.label}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">{selectedReport.value}</p>
                </div>
                <p className="text-right text-xs text-slate-500">
                  Illustrative summary · {period}
                </p>
              </div>
              <ReportGraph report={selectedReport} />
              <p className="mt-4 text-xs leading-5 text-slate-400">
                This graph uses demo data only. Connect live analytics endpoints to report actual platform activity.
              </p>
            </section>
          </div>
        )}

        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6">
          <div className="flex items-start gap-3">
            <BarChart3 size={22} className="mt-0.5 text-indigo-600" />
            <div>
              <h4 className="font-semibold text-slate-900">Analytics integration required</h4>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Connect your database and reporting endpoints to show actual member growth, payment totals, content engagement, and welfare outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Settings size={21} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Admin preferences</h3>
            <p className="mt-1 text-sm text-slate-500">
              Toggle these local demo preferences.
            </p>
          </div>
        </div>

        <div className="mt-6 divide-y divide-slate-100">
          <label className="flex cursor-pointer items-center justify-between gap-4 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Administrative notifications
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enable the local preference for admin notifications.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(event) => setNotifications(event.target.checked)}
              className="h-5 w-5 accent-indigo-600"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-4 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Summary digest
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Store a local preference for a periodic summary.
              </p>
            </div>
            <input
              type="checkbox"
              checked={digest}
              onChange={(event) => setDigest(event.target.checked)}
              className="h-5 w-5 accent-indigo-600"
            />
          </label>
        </div>

        <button
          onClick={() =>
            setNotice(
              `Demo preferences selected: notifications ${notifications ? "on" : "off"}, summary digest ${digest ? "on" : "off"}. Connect a settings API to save them permanently.`
            )
          }
          className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Save preferences
        </button>

        {notice && (
          <p role="status" className="mt-4 rounded-xl bg-indigo-50 p-4 text-sm leading-6 text-indigo-800">
            {notice}
          </p>
        )}
      </section>
    </AdminShell>
  );
}
