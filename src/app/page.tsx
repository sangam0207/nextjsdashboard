// "use client"
// import React, { useState, ReactNode } from "react";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   ResponsiveContainer,
//   Area,
//   AreaChart,
// } from "recharts";
// import {
//   Home,
//   TrendingUp,
//   Users,
//   Settings,
//   CreditCard,
//   FileText,
//   Shield,
//   Link as LinkIcon,
//   Zap,
//   Gift,
//   Star,
//   Bell,
//   LogOut,
//   ChevronDown,
//   Wallet,
//   Calendar,
//   ShoppingBag,
//   Eye,
//   LucideIcon,
// } from "lucide-react";

// // ---------------- Types ----------------
// interface SidebarProps {
//   activeItem: string;
//   onItemClick: (id: string) => void;
// }

// interface SidebarItem {
//   id: string;
//   icon: LucideIcon;
//   label: string;
// }

// interface StatsCardProps {
//   icon: LucideIcon;
//   title: string;
//   value: string;
//   subtitle: string;
//   trend?: string;
//   bgColor?: string;
// }

// interface RankCardProps {
//   rank: string;
//   name: string;
//   position?: string;
//   avatar: string;
// }

// interface LayoutProps {
//   children: ReactNode;
// }

// // ---------------- Layout Components ----------------
// const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
//   const sidebarItems: SidebarItem[] = [
//     { id: "dashboard", icon: Home, label: "Dashboard" },
//     { id: "earnings", icon: TrendingUp, label: "Earnings" },
//     { id: "tiers", icon: Users, label: "Tiers" },
//     { id: "m-tools", icon: Settings, label: "M-Tools" },
//     { id: "trainings", icon: FileText, label: "Trainings" },
//     { id: "kyc", icon: Shield, label: "KYC" },
//     { id: "leadlink", icon: LinkIcon, label: "LeadLink" },
//     { id: "refinto", icon: Zap, label: "Refinto" },
//     { id: "qualify", icon: Star, label: "Qualify" },
//     { id: "rewards", icon: Gift, label: "Rewards" },
//   ];

//   return (
//     <div className="w-64 bg-[#21222D] h-screen flex flex-col fixed left-0 top-0 z-10">
//       {/* Logo */}
//       <div className="p-6 border-b border-gray-800">
//         <div className="flex items-center space-x-2">
//           <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
//             <span className="text-white font-bold text-sm">R</span>
//           </div>
//           <span className="text-white font-semibold text-lg">Razorpay</span>
//         </div>
//       </div>

//       {/* Navigation */}
//       <nav className="flex-1 px-4 py-6">
//         <ul className="space-y-2">
//           {sidebarItems.map((item) => (
//             <li key={item.id}>
//               <button
//                 onClick={() => onItemClick(item.id)}
//                 className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
//                   activeItem === item.id
//                     ? "bg-blue-600 text-white"
//                     : "text-gray-400 hover:text-white hover:bg-[#21222D]"
//                 }`}
//               >
//                 <item.icon size={20} />
//                 <span>{item.label}</span>
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>
//     </div>
//   );
// };

// const Navbar: React.FC = () => (
//   <div className="bg-[#21222D] border-b border-gray-800 px-6 py-4 fixed top-0 right-0 left-64 z-5">
//     <div className="flex items-center justify-between">
//       <div className="flex items-center space-x-4">
//         <h1 className="text-white text-xl font-semibold">
//           Hello, Piyush Patyal 👋
//         </h1>
//       </div>

//       <div className="flex items-center space-x-6">
//         {/* Countdown Timer */}
//         <div className="flex items-center space-x-2 text-white">
//           <span className="text-sm">6 Days</span>
//           <div className="flex items-center space-x-1 font-mono">
//             <span className="bg-[#21222D] px-2 py-1 rounded text-lg">1 1</span>
//             <span>:</span>
//             <span className="bg-[#21222D] px-2 py-1 rounded text-lg">5 9</span>
//             <span>:</span>
//             <span className="bg-[#21222D] px-2 py-1 rounded text-lg">0 9</span>
//           </div>
//           <span className="text-xs text-gray-400 ml-2">
//             Your next level is just one click away...
//           </span>
//         </div>

//         {/* Rocket Icon */}
//         <div className="w-10 h-10 bg-[#21222D] rounded-full flex items-center justify-center">
//           <div className="text-2xl">🚀</div>
//         </div>

//         {/* Notifications */}
//         <Bell
//           className="text-gray-400 hover:text-white cursor-pointer"
//           size={20}
//         />

//         {/* Profile */}
//         <div className="flex items-center space-x-2 cursor-pointer">
//           <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
//             <span className="text-white text-sm font-medium">P</span>
//           </div>
//           <ChevronDown className="text-gray-400" size={16} />
//         </div>
//       </div>
//     </div>
//   </div>
// );

// // ---------------- Dashboard Components ----------------
// const StatsCard: React.FC<StatsCardProps> = ({
//   icon: Icon,
//   title,
//   value,
//   subtitle,
//   trend,
//   bgColor = "bg-[#21222D]",
// }) => (
//   <div className={`${bgColor} rounded-xl p-6 border border-gray-700`}>
//     <div className="flex items-center justify-between mb-4">
//       <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
//         <Icon className="text-white" size={24} />
//       </div>
//     </div>
//     <div className="space-y-2">
//       <p className="text-white text-2xl font-bold">{value}</p>
//       <p className="text-gray-400 text-sm">{title}</p>
//       <p className="text-green-400 text-xs">{subtitle}</p>
//     </div>
//   </div>
// );

// const RankCard: React.FC<RankCardProps> = ({ rank, name, avatar }) => (
//   <div className="flex items-center justify-between py-2 shadow-xl">
//     <div className="flex items-center space-x-3">
//       <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
//         <span className="text-white text-sm">{avatar}</span>
//       </div>
//       <span className="text-white text-sm">{name}</span>
//     </div>
//     <span className="text-gray-400 text-sm">#{rank}</span>
//   </div>
// );

// // ---------------- Page Components ----------------
// const DashboardPage: React.FC = () => {
//   const earningLevelData = [
//     { name: "Mon", value: 280 },
//     { name: "Tue", value: 320 },
//     { name: "Wed", value: 380 },
//     { name: "Thu", value: 290 },
//     { name: "Fri", value: 420 },
//     { name: "Sat", value: 350 },
//     { name: "Sun", value: 380 },
//   ];

//   const totalEarningData = [
//     { name: "Jan", value: 200 },
//     { name: "Feb", value: 180 },
//     { name: "Mar", value: 250 },
//     { name: "Apr", value: 320 },
//     { name: "May", value: 280 },
//     { name: "Jun", value: 400 },
//     { name: "Jul", value: 350 },
//     { name: "Aug", value: 450 },
//     { name: "Sep", value: 380 },
//     { name: "Oct", value: 420 },
//     { name: "Nov", value: 350 },
//     { name: "Dec", value: 380 },
//   ];

//   return (
//     <div className="grid grid-cols-12 gap-6">
//       {/* Earnings Insights */}
//       <div className="col-span-8">
//         <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 shadow-2xl">
//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h2 className="text-white text-lg font-semibold">
//                 Earnings Insights
//               </h2>
//               <p className="text-gray-400 text-sm">Performance Summary</p>
//             </div>
//           </div>

//           <div className="grid grid-cols-4 gap-4">
//             <StatsCard
//               icon={Wallet}
//               title="All Time"
//               value="₹ 51,060"
//               subtitle="+5% from yesterday"
//               bgColor="bg-gray-700"
//             />
//             <StatsCard
//               icon={Calendar}
//               title="All time paid"
//               value="₹ 21,340"
//               subtitle="+8% from yesterday"
//               bgColor="bg-gray-700"
//             />
//             <StatsCard
//               icon={ShoppingBag}
//               title="In last 30 Days"
//               value="₹ 10,162"
//               subtitle="+2% from yesterday"
//               bgColor="bg-gray-700"
//             />
//             <StatsCard
//               icon={TrendingUp}
//               title="In last 7 Days"
//               value="₹ 3,890"
//               subtitle="+4% from yesterday"
//               bgColor="bg-gray-700"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Earning Level Chart */}
//       <div className="col-span-4">
//         <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 shadow-2xl">
//           <div className="flex items-center justify-between mb-4">
//             <h3 className="text-white text-lg font-semibold">Earning Level</h3>
//             <div className="flex items-center space-x-2">
//               <span className="text-gray-400 text-sm">Weekly</span>
//               <ChevronDown className="text-gray-400" size={16} />
//             </div>
//           </div>

//           <div className="mb-4">
//             <div className="flex items-baseline space-x-2">
//               <span className="text-white text-xs">Earning</span>
//             </div>
//             <div className="text-white text-xl font-bold">₹ 8,890</div>
//           </div>

//           <div className="h-32">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={earningLevelData}>
//                 <Bar dataKey="value" fill="#10b981" radius={[2, 2, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>

//       {/* Your Rank */}
//       <div className="col-span-4">
//         <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 shadow-2xl">
//           <div className="mb-6">
//             <h3 className="text-white text-lg font-semibold">Your Rank</h3>
//             <p className="text-gray-400 text-sm">Among other affiliates</p>
//           </div>

//           <div className="text-center mb-6">
//             <div className="text-white text-3xl font-bold">#6987</div>
//           </div>

//           <div className="space-y-3">
//             <RankCard rank="6986" name="Taniya Patyal" avatar="T" />
//             <RankCard rank="6987" name="Piyush Patyal" avatar="P" />
//             <RankCard rank="6988" name="Uttkaran Singh" avatar="U" />
//           </div>
//         </div>
//       </div>

//       {/* Total Earning Chart */}
//       <div className="col-span-8">
//         <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 shadow-2xl">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-white text-lg font-semibold">Total Earning</h3>
//             <div className="flex items-center space-x-4">
//               <div className="flex items-center space-x-2">
//                 <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//                 <span className="text-gray-400 text-sm">Revenue</span>
//               </div>
//             </div>
//           </div>

//           <div className="h-64">
//             <ResponsiveContainer width="100%" height="100%">
//               <AreaChart data={totalEarningData}>
//                 <defs>
//                   <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
//                     <stop
//                       offset="5%"
//                       stopColor="#3b82f6"
//                       stopOpacity={0.3}
//                     />
//                     <stop
//                       offset="95%"
//                       stopColor="#3b82f6"
//                       stopOpacity={0}
//                     />
//                   </linearGradient>
//                 </defs>
//                 <XAxis
//                   dataKey="name"
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#6b7280", fontSize: 12 }}
//                 />
//                 <YAxis
//                   axisLine={false}
//                   tickLine={false}
//                   tick={{ fill: "#6b7280", fontSize: 12 }}
//                 />
//                 <Area
//                   type="monotone"
//                   dataKey="value"
//                   stroke="#3b82f6"
//                   strokeWidth={2}
//                   fillOpacity={1}
//                   fill="url(#colorRevenue)"
//                 />
//               </AreaChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ---------------- Other Pages ----------------
// const EarningsPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 shadow-2xl">
//     <h2 className="text-white text-2xl font-bold mb-4">Earnings Page</h2>
//     <p className="text-gray-400">
//       This is the earnings page. Add your earnings content here.
//     </p>
//   </div>
// );

// const TiersPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">Tiers Page</h2>
//     <p className="text-gray-400">
//       This is the tiers page. Add your tiers content here.
//     </p>
//   </div>
// );

// const MToolsPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">M-Tools Page</h2>
//     <p className="text-gray-400">
//       This is the M-Tools page. Add your tools content here.
//     </p>
//   </div>
// );

// const TrainingsPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">Trainings Page</h2>
//     <p className="text-gray-400">
//       This is the trainings page. Add your training content here.
//     </p>
//   </div>
// );

// const KYCPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">KYC Page</h2>
//     <p className="text-gray-400">
//       This is the KYC page. Add your KYC content here.
//     </p>
//   </div>
// );

// const LeadLinkPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">LeadLink Page</h2>
//     <p className="text-gray-400">
//       This is the LeadLink page. Add your lead link content here.
//     </p>
//   </div>
// );

// const RefintoPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">Refinto Page</h2>
//     <p className="text-gray-400">
//       This is the Refinto page. Add your refinto content here.
//     </p>
//   </div>
// );

// const QualifyPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">Qualify Page</h2>
//     <p className="text-gray-400">
//       This is the Qualify page. Add your qualify content here.
//     </p>
//   </div>
// );

// const RewardsPage: React.FC = () => (
//   <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
//     <h2 className="text-white text-2xl font-bold mb-4">Rewards Page</h2>
//     <p className="text-gray-400">
//       This is the Rewards page. Add your rewards content here.
//     </p>
//   </div>
// );

// // ---------------- Layout Wrapper ----------------
// const Layout: React.FC<LayoutProps> = ({ children }) => (
//   <div className="min-h-screen bg-[#21222D] w-full">
//     <Navbar />
//     <div className="pt-20 pl-64 w-full ">
//       <main className="p-6">{children}</main>
//     </div>
//   </div>
// );

// // ---------------- App ----------------
// const App: React.FC = () => {
//   const [activeItem, setActiveItem] = useState<string>("dashboard");

//   const renderPage = (): ReactNode => {
//     switch (activeItem) {
//       case "dashboard":
//         return <DashboardPage />;
//       case "earnings":
//         return <EarningsPage />;
//       case "tiers":
//         return <TiersPage />;
//       case "m-tools":
//         return <MToolsPage />;
//       case "trainings":
//         return <TrainingsPage />;
//       case "kyc":
//         return <KYCPage />;
//       case "leadlink":
//         return <LeadLinkPage />;
//       case "refinto":
//         return <RefintoPage />;
//       case "qualify":
//         return <QualifyPage />;
//       case "rewards":
//         return <RewardsPage />;
//       default:
//         return <DashboardPage />;
//     }
//   };

//   return (
//     <div className="flex h-screen bg-[#21222D]">
//       <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
//       <Layout>{renderPage()}</Layout>
//     </div>
//   );
// };

// export default App;
"use client";
import React, { useState, ReactNode } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  Home,
  TrendingUp,
  Users,
  Settings,
  FileText,
  Shield,
  Link as LinkIcon,
  Zap,
  Gift,
  Star,
  Bell,
  ChevronDown,
  Wallet,
  Calendar,
  ShoppingBag,
  LucideIcon,
} from "lucide-react";

// ---------------- Types ----------------
interface SidebarProps {
  activeItem: string;
  onItemClick: (id: string) => void;
}
interface SidebarItem {
  id: string;
  icon: LucideIcon;
  label: string;
}
interface StatsCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  subtitle: string;
  trend?: string;
  bgColor?: string;
}
interface RankCardProps {
  rank: string;
  name: string;
  position?: string;
  avatar: string;
}
interface LayoutProps {
  children: ReactNode;
}

// ---------------- Layout Components ----------------
const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
  const sidebarItems: SidebarItem[] = [
    { id: "dashboard", icon: Home, label: "Dashboard" },
    { id: "earnings", icon: TrendingUp, label: "Earnings" },
    { id: "tiers", icon: Users, label: "Tiers" },
    { id: "m-tools", icon: Settings, label: "M-Tools" },
    { id: "trainings", icon: FileText, label: "Trainings" },
    { id: "kyc", icon: Shield, label: "KYC" },
    { id: "leadlink", icon: LinkIcon, label: "LeadLink" },
    { id: "refinto", icon: Zap, label: "Refinto" },
    { id: "qualify", icon: Star, label: "Qualify" },
    { id: "rewards", icon: Gift, label: "Rewards" },
  ];

  return (
    <div className="w-64 bg-[#21222D] h-screen flex flex-col fixed left-0 top-0 z-10 hidden md:flex">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">R</span>
          </div>
          <span className="text-white font-semibold text-lg">Razorpay</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {sidebarItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onItemClick(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${
                  activeItem === item.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-[#21222D]"
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

const Navbar: React.FC = () => (
  <div className="bg-[#21222D] border-b border-gray-800 px-4 md:px-6 py-4 fixed top-0 right-0 left-0 md:left-64 z-5">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-white text-lg md:text-xl font-semibold">
          Hello, Piyush Patyal 👋
        </h1>
      </div>

      <div className="flex items-center space-x-4 md:space-x-6">
        {/* Countdown Timer */}
        <div className="hidden sm:flex items-center space-x-2 text-white">
          <span className="text-sm">6 Days</span>
          <div className="flex items-center space-x-1 font-mono">
            <span className="bg-[#21222D] px-2 py-1 rounded text-lg">1 1</span>
            <span>:</span>
            <span className="bg-[#21222D] px-2 py-1 rounded text-lg">5 9</span>
            <span>:</span>
            <span className="bg-[#21222D] px-2 py-1 rounded text-lg">0 9</span>
          </div>
          <span className="text-xs text-gray-400 ml-2">
            Your next level is just one click away...
          </span>
        </div>

        {/* Rocket Icon */}
        <div className="w-10 h-10 bg-[#21222D] rounded-full flex items-center justify-center">
          <div className="text-2xl">🚀</div>
        </div>

        {/* Notifications */}
        <Bell
          className="text-gray-400 hover:text-white cursor-pointer"
          size={20}
        />

        {/* Profile */}
        <div className="flex items-center space-x-2 cursor-pointer">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">P</span>
          </div>
          <ChevronDown className="text-gray-400 hidden sm:block" size={16} />
        </div>
      </div>
    </div>
  </div>
);

// ---------------- Dashboard Components ----------------
const StatsCard: React.FC<StatsCardProps> = ({
  icon: Icon,
  title,
  value,
  subtitle,
  bgColor = "bg-[#21222D]",
}) => (
  <div className={`${bgColor} rounded-xl p-6 border border-gray-700 flex flex-col justify-between h-full`}>
    <div className="flex items-center justify-between mb-4">
      <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
        <Icon className="text-white" size={24} />
      </div>
    </div>
    <div className="space-y-2">
      <p className="text-white text-2xl font-bold">{value}</p>
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-green-400 text-xs">{subtitle}</p>
    </div>
  </div>
);

const RankCard: React.FC<RankCardProps> = ({ rank, name, avatar }) => (
  <div className="flex items-center justify-between py-2">
    <div className="flex items-center space-x-3">
      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
        <span className="text-white text-sm">{avatar}</span>
      </div>
      <span className="text-white text-sm">{name}</span>
    </div>
    <span className="text-gray-400 text-sm">#{rank}</span>
  </div>
);

// ---------------- Page Components ----------------
const DashboardPage: React.FC = () => {
  const earningLevelData = [
    { name: "Mon", value: 280 },
    { name: "Tue", value: 320 },
    { name: "Wed", value: 380 },
    { name: "Thu", value: 290 },
    { name: "Fri", value: 420 },
    { name: "Sat", value: 350 },
    { name: "Sun", value: 380 },
  ];

  const totalEarningData = [
    { name: "Jan", value: 200 },
    { name: "Feb", value: 180 },
    { name: "Mar", value: 250 },
    { name: "Apr", value: 320 },
    { name: "May", value: 280 },
    { name: "Jun", value: 400 },
    { name: "Jul", value: 350 },
    { name: "Aug", value: 450 },
    { name: "Sep", value: 380 },
    { name: "Oct", value: 420 },
    { name: "Nov", value: 350 },
    { name: "Dec", value: 380 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      {/* Earnings Insights */}
      <div className="md:col-span-8">
        <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
          <h2 className="text-white text-lg font-semibold mb-6">
            Earnings Insights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              icon={Wallet}
              title="All Time"
              value="₹ 51,060"
              subtitle="+5% from yesterday"
              bgColor="bg-gray-700"
            />
            <StatsCard
              icon={Calendar}
              title="All time paid"
              value="₹ 21,340"
              subtitle="+8% from yesterday"
              bgColor="bg-gray-700"
            />
            <StatsCard
              icon={ShoppingBag}
              title="In last 30 Days"
              value="₹ 10,162"
              subtitle="+2% from yesterday"
              bgColor="bg-gray-700"
            />
            <StatsCard
              icon={TrendingUp}
              title="In last 7 Days"
              value="₹ 3,890"
              subtitle="+4% from yesterday"
              bgColor="bg-gray-700"
            />
          </div>
        </div>
      </div>

      {/* Earning Level Chart */}
      <div className="md:col-span-4">
        <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 h-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-lg font-semibold">Earning Level</h3>
            <span className="text-gray-400 text-sm">Weekly</span>
          </div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={earningLevelData}>
                <Bar dataKey="value" fill="#10b981" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Your Rank */}
      <div className="md:col-span-4">
        <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 h-full">
          <h3 className="text-white text-lg font-semibold mb-6">Your Rank</h3>
          <div className="text-center mb-6">
            <div className="text-white text-3xl font-bold">#6987</div>
          </div>
          <div className="space-y-3">
            <RankCard rank="6986" name="Taniya Patyal" avatar="T" />
            <RankCard rank="6987" name="Piyush Patyal" avatar="P" />
            <RankCard rank="6988" name="Uttkaran Singh" avatar="U" />
          </div>
        </div>
      </div>

      {/* Total Earning Chart */}
      <div className="md:col-span-8">
        <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 h-full">
          <h3 className="text-white text-lg font-semibold mb-6">Total Earning</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={totalEarningData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};



// ---------------- App ----------------
// ---------------- Other Pages ----------------
const EarningsPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700 shadow-2xl">
    <h2 className="text-white text-2xl font-bold mb-4">Earnings Page</h2>
    <p className="text-gray-400">
      This is the earnings page. Add your earnings content here.
    </p>
  </div>
);

const TiersPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">Tiers Page</h2>
    <p className="text-gray-400">
      This is the tiers page. Add your tiers content here.
    </p>
  </div>
);

const MToolsPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">M-Tools Page</h2>
    <p className="text-gray-400">
      This is the M-Tools page. Add your tools content here.
    </p>
  </div>
);

const TrainingsPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">Trainings Page</h2>
    <p className="text-gray-400">
      This is the trainings page. Add your training content here.
    </p>
  </div>
);

const KYCPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">KYC Page</h2>
    <p className="text-gray-400">
      This is the KYC page. Add your KYC content here.
    </p>
  </div>
);

const LeadLinkPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">LeadLink Page</h2>
    <p className="text-gray-400">
      This is the LeadLink page. Add your lead link content here.
    </p>
  </div>
);

const RefintoPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">Refinto Page</h2>
    <p className="text-gray-400">
      This is the Refinto page. Add your refinto content here.
    </p>
  </div>
);

const QualifyPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">Qualify Page</h2>
    <p className="text-gray-400">
      This is the Qualify page. Add your qualify content here.
    </p>
  </div>
);

const RewardsPage: React.FC = () => (
  <div className="bg-[#21222D] rounded-xl p-6 border border-gray-700">
    <h2 className="text-white text-2xl font-bold mb-4">Rewards Page</h2>
    <p className="text-gray-400">
      This is the Rewards page. Add your rewards content here.
    </p>
  </div>
);

// ---------------- Layout Wrapper ----------------
const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div className="min-h-screen bg-[#21222D] w-full">
    <Navbar />
    <div className="pt-20 md:pl-64 w-full pl-0 ">
      <main className="p-6">{children}</main>
    </div>
  </div>
);

// ---------------- App ----------------
const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<string>("dashboard");

  const renderPage = (): ReactNode => {
    switch (activeItem) {
      case "dashboard":
        return <DashboardPage />;
      case "earnings":
        return <EarningsPage />;
      case "tiers":
        return <TiersPage />;
      case "m-tools":
        return <MToolsPage />;
      case "trainings":
        return <TrainingsPage />;
      case "kyc":
        return <KYCPage />;
      case "leadlink":
        return <LeadLinkPage />;
      case "refinto":
        return <RefintoPage />;
      case "qualify":
        return <QualifyPage />;
      case "rewards":
        return <RewardsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex h-screen bg-[#21222D]">
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      <Layout>{renderPage()}</Layout>
    </div>
  );
  };

  

export default App;
