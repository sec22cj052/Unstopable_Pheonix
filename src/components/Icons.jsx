import {
    Home, LayoutDashboard, Briefcase, FolderOpen,
    AlertTriangle, AlertCircle, CheckCircle2, CheckCircle, Shield,
    User, Users, UserCheck,
    Droplets, Zap, Trash2, GraduationCap, HelpCircle, Construction,
    MapPin, Camera, Mic, MicOff, X, ChevronRight, ChevronLeft, ChevronDown,
    RefreshCw, IndianRupee, Megaphone, Menu, LogOut,
    Bell, Settings, Phone, Building2, FileText,
    Star, ThumbsUp, Eye, EyeOff, Lock, ArrowLeft, ArrowRight,
    Search, Filter, Plus, Minus, Edit, Trash,
    Calendar, Clock, Wifi, WifiOff, Upload, Download,
    Route, Antenna, Globe, Info, Send, Check
} from 'lucide-react';

// Named exports for clean usage: Icons.Water, Icons.Road, etc.
export const Icons = {
    // Navigation
    Home,
    Dashboard: LayoutDashboard,
    Projects: FolderOpen,
    Funds: IndianRupee,
    Profile: User,
    Menu,
    Bell,

    // Issues / Actions
    Report: Megaphone,
    Alert: AlertTriangle,
    AlertCircle,
    Camera,
    Mic,
    MicOff,
    Send,
    Check,
    Upload,

    // Issue Types
    Water: Droplets,
    Road: Route,
    Electric: Zap,
    Waste: Trash2,
    School: GraduationCap,
    Other: HelpCircle,
    Construction,

    // State
    Verify: CheckCircle2,
    CheckCircle,
    Trust: Shield,
    Lock,
    Star,
    ThumbsUp,

    // Location / Map
    Location: MapPin,
    Globe,

    // UI Controls
    Close: X,
    ChevronRight,
    ChevronLeft,
    ChevronDown,
    ArrowLeft,
    ArrowRight,
    Search,
    Filter,
    Plus,
    Minus,
    Edit,
    Delete: Trash,
    Info,

    // Status
    Refresh: RefreshCw,
    Clock,
    Calendar,
    Wifi,
    WifiOff,

    // People
    Users,
    UserCheck,

    // Data
    Rupee: IndianRupee,
    FileText,
    Download,
    Eye,
    EyeOff,

    // Misc
    Logout: LogOut,
    Settings,
    Phone,
    Building: Building2,
    Antenna,
};
