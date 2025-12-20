import { useEffect, useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getTimeTables, type TimeTableRead } from "@/api/time-table";
import { SERVER_URL } from "@/axios/axios";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Calendar,
    GraduationCap,
    Eye,
    Download,
    Search,
    FilterX,
    FileText
} from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TimeTablePage() {
    const { changeBreadCrumb } = useOutletContext<any>();

    const getFullUrl = (path: string) => {
        if (!path) return "#";
        if (path.startsWith("http")) return path;
        const cleanServerUrl = SERVER_URL.endsWith("/") ? SERVER_URL.slice(0, -1) : SERVER_URL;
        const cleanPath = path.startsWith("/") ? path : `/${path}`;
        return `${cleanServerUrl}${cleanPath}`;
    };

    const [timeTables, setTimeTables] = useState<TimeTableRead[]>([]);
    const [loading, setLoading] = useState(true);

    // Filter States
    const [searchQuery, setSearchQuery] = useState("");
    const [yearFilter, setYearFilter] = useState("all");
    const [semesterFilter, setSemesterFilter] = useState("all");
    const [fieldFilter, setFieldFilter] = useState("all");

    useEffect(() => {
        changeBreadCrumb("Time Table");
        const fetchData = async () => {
            try {
                const data = await getTimeTables();
                setTimeTables(data);
            } catch (error) {
                console.error("Failed to fetch time tables:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Derived unique values for filters
    const years = useMemo(() => ["all", ...new Set(timeTables.map(t => t.university_year))], [timeTables]);
    const fields = useMemo(() => ["all", ...new Set(timeTables.map(t => t.field))], [timeTables]);

    const filteredTimeTables = useMemo(() => {
        return timeTables.filter(tt => {
            const matchSearch =
                tt.university_year.toLowerCase().includes(searchQuery.toLowerCase()) ||
                tt.field.toLowerCase().includes(searchQuery.toLowerCase());

            const matchYear = yearFilter === "all" || tt.university_year === yearFilter;
            const matchSemester = semesterFilter === "all" || tt.semester.toString() === semesterFilter;
            const matchField = fieldFilter === "all" || tt.field === fieldFilter;

            return matchSearch && matchYear && matchSemester && matchField;
        });
    }, [timeTables, searchQuery, yearFilter, semesterFilter, fieldFilter]);

    const clearFilters = () => {
        setSearchQuery("");
        setYearFilter("all");
        setSemesterFilter("all");
        setFieldFilter("all");
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 p-4">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold tracking-tight">Time Table</h1>
                <p className="text-muted-foreground">Detailed schedule and academic planning results.</p>
            </div>

            {/* Filters Section */}
            <Card className="border-blue-50 bg-blue-50/20">
                <CardContent className="p-4 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input
                            placeholder="Search by year or field..."
                            className="pl-9 bg-white"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap gap-2 items-center">
                        <Select value={yearFilter} onValueChange={setYearFilter}>
                            <SelectTrigger className="w-[140px] bg-white">
                                <SelectValue placeholder="Year" />
                            </SelectTrigger>
                            <SelectContent>
                                {years.map(y => (
                                    <SelectItem key={y} value={y}>{y === "all" ? "All Years" : y}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={semesterFilter} onValueChange={setSemesterFilter}>
                            <SelectTrigger className="w-[120px] bg-white">
                                <SelectValue placeholder="Semester" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Semesters</SelectItem>
                                <SelectItem value="1">Semester 1</SelectItem>
                                <SelectItem value="2">Semester 2</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={fieldFilter} onValueChange={setFieldFilter}>
                            <SelectTrigger className="w-[140px] bg-white">
                                <SelectValue placeholder="Field" />
                            </SelectTrigger>
                            <SelectContent>
                                {fields.map(f => (
                                    <SelectItem key={f} value={f}>{f === "all" ? "All Fields" : f}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Button variant="ghost" size="icon" onClick={clearFilters} title="Clear Filters" className="text-muted-foreground">
                            <FilterX className="size-4" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Grid Section */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredTimeTables.length > 0 ? (
                    filteredTimeTables.map((tt) => (
                        <Card key={tt.id} className="overflow-hidden border-blue-100 hover:shadow-lg transition-all duration-300 group">
                            <CardHeader className="bg-blue-50/50 pb-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                            <FileText className="size-4" />
                                        </div>
                                        <CardTitle className="text-lg text-blue-800">{tt.university_year}</CardTitle>
                                    </div>
                                    <div className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                                        S{tt.semester}
                                    </div>
                                </div>
                                <CardDescription className="flex items-center gap-1.5 mt-2">
                                    <GraduationCap className="size-3.5 text-blue-500" />
                                    <span className="font-medium">{tt.field}</span>
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6">
                                <div className="flex flex-col gap-6">
                                    <div className="flex items-center gap-2 text-sm text-foreground/70">
                                        <Calendar className="size-4 text-blue-400" />
                                        <span>Updated schedule for {tt.university_year}</span>
                                    </div>

                                    <div className="flex gap-2">
                                        <Button
                                            asChild
                                            className="flex-1 bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-200"
                                        >
                                            <a href={getFullUrl(tt.url)} target="_blank" rel="noopener noreferrer">
                                                <Eye className="size-4 mr-2" />
                                                View
                                            </a>
                                        </Button>
                                        <Button
                                            asChild
                                            variant="outline"
                                            className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50"
                                        >
                                            <a href={getFullUrl(tt.url)} download={`${tt.field}_S${tt.semester}_${tt.university_year}.pdf`}>
                                                <Download className="size-4 mr-2" />
                                                Download
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center min-h-[50vh] text-center py-20 bg-white rounded-2xl border-2 border-dashed border-blue-50">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                            <Calendar className="size-20 text-blue-200 relative z-10" />
                        </div>
                        <h3 className="text-2xl font-semibold text-gray-900 mb-2">No schedules found</h3>
                        <p className="text-gray-500 max-w-md mx-auto mb-8 text-lg">
                            We couldn't find any time tables matching your current selected filters.
                            Try adjusting them to see more results.
                        </p>
                        <Button
                            onClick={clearFilters}
                            size="lg"
                            className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
                        >
                            <FilterX className="size-5 mr-2" />
                            Clear all filters
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
