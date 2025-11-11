"use client"
import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Building2,
  LayoutGrid,
  Globe,
  Users,
  UserCog,
  Shield,
  Wrench,
  BarChart3,
  Bell,
  Search,
  ChevronDown,
  Camera,
  WifiOff,
  PlayCircle,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  IndianRupee,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// --- Dummy Data ---
const hotels = [
  { id: "H01", name: "The Regal Orchid", city: "Mumbai" },
  { id: "H02", name: "Emerald Palace", city: "Delhi" },
  { id: "H03", name: "Azure Bay", city: "Goa" },
  { id: "H04", name: "Ivory Heights", city: "Bengaluru" },
  { id: "H05", name: "Saffron Sands", city: "Jaipur" },
  { id: "H06", name: "Opal Crown", city: "Kolkata" },
  { id: "H07", name: "Silver Vista", city: "Hyderabad" },
  { id: "H08", name: "Celeste Court", city: "Chennai" },
];

const kpis = [
  { label: "Occupancy", value: 82, suffix: "%", delta: +3.2 },
  { label: "ADR", value: 12650, prefix: "₹", delta: +4.7 },
  { label: "RevPAR", value: 10393, prefix: "₹", delta: +5.1 },
  { label: "Bookings", value: 1248, suffix: "", delta: -2.1 },
];

const trendData = Array.from({ length: 12 }).map((_, i) => ({
  month: new Date(2025, i, 1).toLocaleString("en", { month: "short" }),
  occupancy: 60 + Math.round(Math.random() * 35),
  revpar: 7000 + Math.round(Math.random() * 6000),
  adr: 9000 + Math.round(Math.random() * 7000),
}));

const deptBreakdown = [
  { name: "Rooms", value: 42 },
  { name: "F&B", value: 26 },
  { name: "Spa", value: 12 },
  { name: "Events", value: 10 },
  { name: "Other", value: 10 },
];

const staff = [
  { name: "A. Nair", role: "Front Office", status: "On Duty" },
  { name: "R. Singh", role: "Housekeeping", status: "On Break" },
  { name: "M. Khan", role: "Security", status: "Patrolling" },
  { name: "J. D'Souza", role: "F&B", status: "Service" },
  { name: "P. Sharma", role: "Engineering", status: "Ticket #431" },
];

const tickets = [
  { id: "#431", title: "AC not cooling (12th floor)", prio: "High", progress: 70 },
  { id: "#428", title: "Pool pH calibration", prio: "Medium", progress: 45 },
  { id: "#419", title: "Lobby chandelier cleaning", prio: "Low", progress: 20 },
];

const alerts = [
  { type: "Notice", text: "VIP arrival at Azure Bay 18:30", icon: <CheckCircle2 className="h-4 w-4" /> },
  { type: "Risk", text: "Camera 07 offline - Emerald Palace", icon: <WifiOff className="h-4 w-4" /> },
  { type: "Warn", text: "2 fire detectors need service - Opal Crown", icon: <AlertTriangle className="h-4 w-4" /> },
];

const cameras = Array.from({ length: 8 }).map((_, i) => ({
  id: `C${i + 1}`,
  name: `Cam ${i + 1}`,
  site: hotels[i].name,
  status: i % 3 === 0 ? "offline" : "recording",
}));

type StatCardProps = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: number;
};

const StatCard: React.FC<StatCardProps> = ({ label, value, prefix = "", suffix = "", delta }) => {
  const up = delta >= 0;
  const progressValue = Math.min(
    100,
    Math.max(0, up ? 50 + delta * 5 : 50 - Math.abs(delta) * 5)
  );

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-2">
        <CardDescription className="text-sm text-muted-foreground">{label}</CardDescription>
        <CardTitle className="flex items-end gap-2 text-3xl font-semibold">
          <span>
            {prefix}
            {new Intl.NumberFormat("en-IN").format(value)}
            {suffix}
          </span>
          <Badge variant={up ? "default" : "destructive"} className="rounded-full text-xs">
            {up ? "▲" : "▼"} {Math.abs(delta)}%
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Progress value={progressValue} />
      </CardContent>
    </Card>
  );
};

function Header() {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-black/90 text-white grid place-content-center shadow-sm">
          <Building2 className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl font-semibold leading-tight">Aurelius Hotels • Admin Command Center</h1>
          <p className="text-sm text-muted-foreground">Unified control for 8 luxury properties</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="gap-2"><Search className="h-4 w-4"/>Search</Button>
        <Button variant="outline" size="sm" className="gap-2"><Bell className="h-4 w-4"/>Alerts</Button>
        <Avatar className="h-9 w-9">
          <AvatarImage src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=80&auto=format&fit=crop" alt="admin" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

function HotelPicker() {
  const [selected, setSelected] = React.useState(hotels.map(h => h.id));
  const label = selected.length === hotels.length ? "All Hotels" : `${selected.length} Selected`;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" className="gap-2 rounded-2xl"><LayoutGrid className="h-4 w-4" /> {label} <ChevronDown className="h-4 w-4"/></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64">
        <DropdownMenuLabel className="text-xs">Toggle properties</DropdownMenuLabel>
        {hotels.map(h => (
          <DropdownMenuCheckboxItem
            key={h.id}
            checked={selected.includes(h.id)}
            onCheckedChange={(v) => setSelected(p => v ? [...p, h.id] : p.filter(i => i !== h.id))}
          >{h.name} — <span className="text-muted-foreground text-xs">{h.city}</span></DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function OverviewCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base">Occupancy Trend</CardTitle>
          <CardDescription>Last 12 months</CardDescription>
        </CardHeader>
        <CardContent className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="occ" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#000" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#000" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12}/>
              <YAxis tickLine={false} axisLine={false} fontSize={12} domain={[0, 100]} />
              <Tooltip cursor={{ opacity: 0.1 }}/>
              <Area type="monotone" dataKey="occupancy" stroke="#000" fillOpacity={1} fill="url(#occ)"/>
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base">RevPAR</CardTitle>
          <CardDescription>₹ per available room</CardDescription>
        </CardHeader>
        <CardContent className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12}/>
              <YAxis tickLine={false} axisLine={false} fontSize={12}/>
              <Tooltip cursor={{ opacity: 0.1 }}/>
              <Line type="monotone" dataKey="revpar" stroke="#000" strokeWidth={2} dot={false}/>
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base">Revenue by Department</CardTitle>
          <CardDescription>Current month mix</CardDescription>
        </CardHeader>
        <CardContent className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={deptBreakdown} dataKey="value" nameKey="name" outerRadius={80} innerRadius={40}>
                {deptBreakdown.map((_, i) => (
                  <Cell key={`c-${i}`} fill={`hsl(${i * 70}, 10%, 20%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function StaffList() {
  return (
    <Card className="rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2"><UserCog className="h-4 w-4"/> Key Staff</CardTitle>
        <CardDescription>Live status snapshot</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {staff.map((s) => (
          <div key={s.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8"><AvatarFallback>{s.name.split(" ")[0][0]}</AvatarFallback></Avatar>
              <div>
                <div className="text-sm font-medium">{s.name}</div>
                <div className="text-xs text-muted-foreground">{s.role}</div>
              </div>
            </div>
            <Badge variant="secondary" className="rounded-full text-xs">{s.status}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Tickets() {
  return (
    <Card className="rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2"><Wrench className="h-4 w-4"/> Open Work Orders</CardTitle>
        <CardDescription>Facility & engineering</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {tickets.map(t => (
          <div key={t.id} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="font-medium">{t.id} · {t.title}</div>
              <Badge variant={t.prio === "High" ? "destructive" : t.prio === "Medium" ? "default" : "secondary"} className="rounded-full text-xs">{t.prio}</Badge>
            </div>
            <Progress value={t.progress} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Alerts() {
  return (
    <Card className="rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4"/> Security & Ops Feed</CardTitle>
        <CardDescription>System notifications</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((a, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <span>{a.icon}</span>
              <span>{a.text}</span>
            </div>
            <Badge variant="secondary" className="rounded-full text-xs">{a.type}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function CameraGrid() {
  return (
    <Card className="rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2"><Camera className="h-4 w-4"/> Surveillance</CardTitle>
        <CardDescription>Live camera tiles (demo)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {cameras.map(c => (
            <div key={c.id} className="aspect-video rounded-xl bg-muted relative overflow-hidden">
              <div className="absolute inset-0 grid place-content-center text-muted-foreground">
                {c.status === "offline" ? <WifiOff className="h-8 w-8"/> : <PlayCircle className="h-8 w-8"/>}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-2 text-xs flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent text-white">
                <span>{c.name} · {c.site}</span>
                <Badge variant={c.status === "offline" ? "destructive" : "default"} className="rounded-full text-[10px]">{c.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function RevenueTiles() {
  const items = [
    { label: "Today", value: 38.2 },
    { label: "MTD", value: 74.6 },
    { label: "QTD", value: 58.3 },
    { label: "YTD", value: 81.9 },
  ];
  return (
    <Card className="rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2"><IndianRupee className="h-4 w-4"/> Revenue Goal Attainment</CardTitle>
        <CardDescription>Portfolio progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {items.map(i => (
            <div key={i.label} className="rounded-xl border p-3">
              <div className="text-xs text-muted-foreground mb-1">{i.label}</div>
              <div className="text-2xl font-semibold mb-2">{i.value}%</div>
              <Progress value={i.value} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ContentCMS() {
  const pages = [
    { page: "Home", status: "Published", last: "Today 11:42" },
    { page: "Dining", status: "Draft", last: "Today 10:05" },
    { page: "Spa", status: "Scheduled", last: "Tomorrow 09:00" },
    { page: "Meetings", status: "Published", last: "Yesterday" },
  ];
  return (
    <Card className="rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2"><Globe className="h-4 w-4"/> Content Management</CardTitle>
        <CardDescription>Pages across sites</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border overflow-hidden">
          <div className="grid grid-cols-3 bg-muted/50 text-xs font-medium p-2">
            <div>Page</div>
            <div>Status</div>
            <div>Last update</div>
          </div>
          {pages.map((p, idx) => (
            <div key={p.page} className={`grid grid-cols-3 items-center p-2 text-sm ${idx % 2 ? "bg-muted/20" : ""}`}>
              <div>{p.page}</div>
              <div>
                <Badge className="rounded-full text-xs" variant={p.status === "Published" ? "default" : p.status === "Draft" ? "secondary" : "outline"}>{p.status}</Badge>
              </div>
              <div className="text-muted-foreground text-xs">{p.last}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function MultiHotelDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 p-4 md:p-6">
      {/* Header */}
      <Header />

      {/* Top Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <HotelPicker />
        <Tabs defaultValue="overview" className="w-full md:w-auto">
          <TabsList className="rounded-2xl">
            <TabsTrigger value="overview" className="gap-2"><BarChart3 className="h-4 w-4"/>Overview</TabsTrigger>
            <TabsTrigger value="content" className="gap-2"><Globe className="h-4 w-4"/>Content</TabsTrigger>
            <TabsTrigger value="visitors" className="gap-2"><Users className="h-4 w-4"/>Visitors</TabsTrigger>
            <TabsTrigger value="staff" className="gap-2"><UserCog className="h-4 w-4"/>Staff</TabsTrigger>
            <TabsTrigger value="surveillance" className="gap-2"><Shield className="h-4 w-4"/>Surveillance</TabsTrigger>
            <TabsTrigger value="facilities" className="gap-2"><Wrench className="h-4 w-4"/>Facilities</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-4 space-y-4">
            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {kpis.map(k => (
                <StatCard key={k.label} {...k} />
              ))}
            </div>
            <OverviewCharts />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <StaffList />
              <Tickets />
              <Alerts />
            </div>
            <RevenueTiles />
          </TabsContent>
          <TabsContent value="content" className="mt-4 space-y-4">
            <ContentCMS />
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Calendar className="h-4 w-4"/> Campaign Planner</CardTitle>
                <CardDescription>Promotions across 8 properties</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {["Winter Getaway", "Spa Festival", "Gala Dinners"].map((c, i) => (
                  <div key={c} className="rounded-xl border p-3">
                    <div className="text-sm font-medium">{c}</div>
                    <div className="text-xs text-muted-foreground mb-2">{i === 0 ? "Live" : i === 1 ? "Draft" : "Scheduled"}</div>
                    <Progress value={i === 0 ? 82 : i === 1 ? 35 : 60} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="visitors" className="mt-4 space-y-4">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base">Visitor Analytics</CardTitle>
                <CardDescription>Sessions, conversion, and channels</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trendData}>
                      <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12}/>
                      <YAxis tickLine={false} axisLine={false} fontSize={12}/>
                      <Tooltip />
                      <Bar dataKey="occupancy" radius={[8,8,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2">
                  {[
                    { k: "Sessions", v: 184_230 },
                    { k: "Conversion", v: "2.8%" },
                    { k: "Avg. Stay", v: "3.1 nights" },
                    { k: "Top Channel", v: "Direct" },
                  ].map((r) => (
                    <div key={r.k} className="flex items-center justify-between rounded-xl border p-3">
                      <span className="text-sm text-muted-foreground">{r.k}</span>
                      <span className="text-sm font-medium">{typeof r.v === "number" ? new Intl.NumberFormat("en-IN").format(r.v) : r.v}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="staff" className="mt-4 space-y-4">
            <StaffList />
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="text-base">Attendance & Scheduling</CardTitle>
                <CardDescription>Roster adherence and leaves</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {["Front Office", "Housekeeping", "F&B", "Engineering"].map((d, i) => (
                  <div key={d} className="rounded-xl border p-3">
                    <div className="text-xs text-muted-foreground">{d}</div>
                    <div className="text-2xl font-semibold mb-2">{[96, 89, 93, 87][i]}%</div>
                    <Progress value={[96,89,93,87][i]} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="surveillance" className="mt-4 space-y-4">
            <CameraGrid />
          </TabsContent>
          <TabsContent value="facilities" className="mt-4 space-y-4">
            <Tickets />
            <RevenueTiles />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer mini bar */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card className="rounded-2xl">
          <CardContent className="p-4 text-sm flex items-center justify-between">
            <div className="flex items-center gap-2"><BarChart3 className="h-4 w-4"/> Portfolio Occupancy</div>
            <div className="font-semibold">82%</div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="p-4 text-sm flex items-center justify-between">
            <div className="flex items-center gap-2"><Users className="h-4 w-4"/> Guests In-house</div>
            <div className="font-semibold">1,946</div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="p-4 text-sm flex items-center justify-between">
            <div className="flex items-center gap-2"><Wrench className="h-4 w-4"/> Active Work Orders</div>
            <div className="font-semibold">18</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
