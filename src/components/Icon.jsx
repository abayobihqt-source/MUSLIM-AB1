// Muslim Icon — curated lucide-react icon renderer.
// Imports only the icons actually used in the app (tree-shakeable) instead of
// the entire lucide-react icon map (~680 KB). Falls back to Circle.
import {
  AlertTriangle, AlignLeft, ArrowLeft, ArrowRight, Award, BadgeCheck,
  BookMarked, BookOpen, BookOpenCheck, BookText, Bot, Brain, Calendar,
  CalendarDays, CalendarHeart, ChartColumn, Check, CheckCircle2, ChevronDown,
  ChevronLeft, ChevronRight, ChevronUp, Circle, Clock, CloudRain, Coins,
  Columns, Construction, Crown, Droplets, Feather, FileText, Flag, Flame,
  GitBranch, Globe, GraduationCap, Hand, HandCoins, HandHeart, Hash, Heart,
  HeartHandshake, Hourglass, Info, Landmark, Languages, LayoutGrid, Library,
  Lightbulb, Loader, Lock, MapPin, MessageCircle, Moon, Newspaper, Palette,
  Pencil, Plane, Plus, RefreshCw, RotateCcw, ScrollText, Search, SearchX,
  Send, Settings, Shield, Smile, Sparkles, Star, StickyNote, Sun, SunMoon,
  Sunrise, Sunset, Sword, Tag, Trash2, Trophy, Type, User, Users, Utensils,
  UtensilsCrossed, Wheat, Zap, Loader2, Copy, Check as CheckIcon, ArrowDown,
  Camera, Mail, TrendingUp, X, XCircle
} from 'lucide-react'

const ICON_MAP = {
  AlertTriangle, AlignLeft, ArrowLeft, ArrowRight, Award, BadgeCheck,
  BookMarked, BookOpen, BookOpenCheck, BookText, Bot, Brain, Calendar,
  CalendarDays, CalendarHeart, ChartColumn, Check, CheckCircle2, ChevronDown,
  ChevronLeft, ChevronRight, ChevronUp, Circle, Clock, CloudRain, Coins,
  Columns, Construction, Crown, Droplets, Feather, FileText, Flag, Flame,
  GitBranch, Globe, GraduationCap, Hand, HandCoins, HandHeart, Hash, Heart,
  HeartHandshake, Hourglass, Info, Landmark, Languages, LayoutGrid, Library,
  Lightbulb, Loader, Loader2, Lock, MapPin, MessageCircle, Moon, Newspaper,
  Palette, Pencil, Plane, Plus, RefreshCw, RotateCcw, ScrollText, Search,
  SearchX, Send, Settings, Shield, Smile, Sparkles, Star, StickyNote, Sun,
  SunMoon, Sunrise, Sunset, Sword, Tag, Trash2, Trophy, Type, User, Users,
  Utensils, UtensilsCrossed, Wheat, Zap, Copy, ArrowDown, Camera, Mail,
  TrendingUp, X, XCircle
}

export default function Icon({ name, size = 20, className, ...props }) {
  const LucideIcon = (name && ICON_MAP[name]) || Circle
  return <LucideIcon size={size} className={className} {...props} />
}
