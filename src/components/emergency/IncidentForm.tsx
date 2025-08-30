import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MapPin, AlertTriangle, Clock, Users, ChevronDown, ChevronUp, Phone, LifeBuoy, Ban, Handshake, MoreHorizontal, XCircle, Copy, MapPinOff, X } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import Map from "../Map";

interface IncidentFormData {
  callerNumber: string;
  callerName: string;
  location: string;
  latitude: string;
  longitude: string;
  incidentType: string;
  priority: string;
  description: string;
  victims: string;
  timeOfIncident: string;
  contactType: string;
  emdadiDetail: string;
  nuisanceType?: string;
  incidentSourceLocation: string;
  incidentDeclarationSource: string;
  organizationalSource: string;
  publicSource: string;
  relativeType: string;
  numberOfInjured: string;
  numberOfVehicles: string;
  numberOfTrapped: string;
  numberOfHouses: string;
  mainComplaint: string;
  cooperatingOrganizations: string;
  victimsList: {
    id: number;
    name: string;
    gender: string;
    age: string;
    contactNumber: string;
  }[];
}

export const IncidentForm = () => {
  const [formData, setFormData] = useState<IncidentFormData>({
    callerNumber: "",
    callerName: "",
    location: "",
    latitude: "",
    longitude: "",
    incidentType: "",
    priority: "",
    description: "",
    victims: "",
    timeOfIncident: "",
    contactType: "",
    emdadiDetail: "",
    nuisanceType: "",
    incidentSourceLocation: "",
    incidentDeclarationSource: "",
    organizationalSource: "",
    publicSource: "",
    relativeType: "",
    numberOfInjured: "",
    numberOfVehicles: "",
    numberOfTrapped: "",
    numberOfHouses: "",
    mainComplaint: "",
    cooperatingOrganizations: "",
    victimsList: []
  });

  const [showDetails, setShowDetails] = useState(false);
  const [amlLocation, setAmlLocation] = useState(true);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [shouldFlyToMarker, setShouldFlyToMarker] = useState(false);

  const parseLatLng = (): [number, number] | null => {
    const lat = parseFloat(formData.latitude);
    const lng = parseFloat(formData.longitude);
    if (!isNaN(lat) && !isNaN(lng)) return [lat, lng];
    return null;
  };

  const [mockPosition,setMockPosition] = useState<[number, number]|null>(null);

  

  const pulseIcon = L.divIcon({
    className: "pulse-marker",
    html: '<div class="w-3 h-3 bg-blue-500 rounded-full"></div>',
    iconSize: [12, 12],
    iconAnchor: [6, 6]
  });

  const SetViewOnPosition = ({ position }: { position: [number, number] | null }) => {
    const map = useMap();
    useEffect(() => {
      if (position) {
        map.flyTo(position, Math.max(map.getZoom(), 14), { duration: 0.75 });
      }
    }, [position, map]);
    return null;
  };

  // Relaxed-typed wrappers to avoid react-leaflet types friction in TSX
  const AnyMapContainer: any = MapContainer as any;
  const AnyTileLayer: any = TileLayer as any;
  const AnyMarker: any = Marker as any;

  const handleInputChange = (field: keyof IncidentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'P1': return 'text-priority-critical';
      case 'P2': return 'text-priority-high';
      case 'P3': return 'text-priority-medium';
      case 'P4': return 'text-priority-low';
      case 'P5': return 'text-priority-info';
      default: return 'text-foreground';
    }
  };

  const getIncidentTypeColor = (type: string) => {
    switch (type) {
      case 'پزشکی': return 'text-priority-critical';
      case 'آتش‌سوزی': return 'text-priority-high';
      case 'تصادف': return 'text-priority-medium';
      case 'جرم': return 'text-priority-high';
      default: return 'text-foreground';
    }
  };


  return (
    <Card className="w-full" dir="rtl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-right">
          <AlertTriangle className="h-5 w-5 text-emergency" />
          گزارش حادثه اضطراری
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* اطلاعات حیاتی - همیشه نمایان */}
        <div className="space-y-4 p-4 bg-muted/50 rounded-lg border-r-4 border-emergency">
          <h3 className="font-semibold text-emergency text-right">اطلاعات حیاتی</h3>
          
          {/* نوع تماس */}
          <div className="space-y-2">
            <Label htmlFor="contactType" className="text-sm font-medium flex items-center gap-2 justify-start">
              <span>نوع تماس *</span>
              <Phone className="h-4 w-4" />
            </Label>
            <RadioGroup
              dir="rtl"
              value={formData.contactType}
              onValueChange={(value) => handleInputChange('contactType', value)}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-right"
            >
              <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                formData.contactType === 'امدادی' 
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' 
                  : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
              }`}>
                <Label htmlFor="contactType-emdadi" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                  <span className="font-medium">امدادی</span>
                  <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                    <LifeBuoy className="h-6 w-6 text-emerald-600" />
                  </div>
                </Label>
                <RadioGroupItem id="contactType-emdadi" value="امدادی" className="h-5 w-5" />
              </div>

              <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                formData.contactType === 'مزاحم' 
                  ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                  : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
              }`}>
                <Label htmlFor="contactType-mazahim" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                  <span className="font-medium">مزاحم</span>
                  <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                    <Ban className="h-6 w-6 text-red-600" />
                  </div>
                </Label>
                <RadioGroupItem id="contactType-mazahim" value="مزاحم" className="h-5 w-5" />
              </div>

              <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                formData.contactType === 'سازمان های همکار' 
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                  : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
              }`}>
                <Label htmlFor="contactType-orgs" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                  <span className="font-medium">سازمان های همکار</span>
                  <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <Handshake className="h-6 w-6 text-blue-600" />
                  </div>
                </Label>
                <RadioGroupItem id="contactType-orgs" value="سازمان های همکار" className="h-5 w-5" />
              </div>

              <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                formData.contactType === 'سایر' 
                  ? 'border-slate-500 bg-slate-50 dark:bg-slate-900/20' 
                  : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
              }`}>
                <Label htmlFor="contactType-other" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                  <span className="font-medium">سایر</span>
                  <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900/30">
                    <MoreHorizontal className="h-6 w-6 text-slate-600" />
                  </div>
                </Label>
                <RadioGroupItem id="contactType-other" value="سایر" className="h-5 w-5" />
              </div>

              <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                formData.contactType === 'ناموفق' 
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20' 
                  : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
              }`}>
                <Label htmlFor="contactType-failed" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                  <span className="font-medium">ناموفق</span>
                  <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                    <XCircle className="h-6 w-6 text-amber-600" />
                  </div>
                </Label>
                <RadioGroupItem id="contactType-failed" value="ناموفق" className="h-5 w-5" />
              </div>
            </RadioGroup>
            {formData.contactType && (
              <span className="text-sm font-semibold text-blue-600 text-right block">
                نوع تماس انتخاب شده: {formData.contactType}
              </span>
            )}

            {formData.contactType === 'امدادی' && (
              <div className="mt-3 space-y-2">
                <Label htmlFor="emdadiDetail" className="text-sm font-medium flex items-center gap-2 justify-start">
                  <span>جزئیات تماس امدادی</span>
                </Label>
                <RadioGroup
                  dir="rtl"
                  value={formData.emdadiDetail}
                  onValueChange={(value) => handleInputChange('emdadiDetail', value)}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3 text-right"
                >
                  <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                    formData.emdadiDetail === 'منجر به اعزام تیم عملیاتی' 
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                  }`}>
                    <Label htmlFor="emdadi-1" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                      <span className="font-medium">منجر به اعزام تیم عملیاتی</span>
                      <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                        <Users className="h-6 w-6 text-emerald-600" />
                      </div>
                    </Label>
                    <RadioGroupItem id="emdadi-1" value="منجر به اعزام تیم عملیاتی" className="h-5 w-5" />
                  </div>
                  
                  <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                    formData.emdadiDetail === 'ب)راهنمایی و هماهنگی' 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                  }`}>
                    <Label htmlFor="emdadi-2" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                      <span className="font-medium">راهنمایی و هماهنگی</span>
                      <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                        <Phone className="h-6 w-6 text-blue-600" />
                      </div>
                    </Label>
                    <RadioGroupItem id="emdadi-2" value="ب)راهنمایی و هماهنگی" className="h-5 w-5" />
                  </div>
                  
                  <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                    formData.emdadiDetail === 'ج)لغو مأموریت' 
                      ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                  }`}>
                    <Label htmlFor="emdadi-3" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                      <span className="font-medium">لغو مأموریت</span>
                      <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                        <XCircle className="h-6 w-6 text-red-600" />
                      </div>
                    </Label>
                    <RadioGroupItem id="emdadi-3" value="ج)لغو مأموریت" className="h-5 w-5" />
                  </div>
                  
                  <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                    formData.emdadiDetail === 'د)اعالم حادثه تکراری' 
                      ? 'border-slate-500 bg-slate-50 dark:bg-slate-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                  }`}>
                    <Label htmlFor="emdadi-4" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                      <span className="font-medium">اعلام حادثه تکراری</span>
                      <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900/30">
                        <Copy className="h-6 w-6 text-slate-600" />
                      </div>
                    </Label>
                    <RadioGroupItem id="emdadi-4" value="د)اعالم حادثه تکراری" className="h-5 w-5" />
                  </div>
                  
                  <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                    formData.emdadiDetail === 'ه)پیگیری حادثه' 
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                  }`}>
                    <Label htmlFor="emdadi-5" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                      <span className="font-medium">پیگیری حادثه</span>
                      <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                        <Clock className="h-6 w-6 text-amber-600" />
                      </div>
                    </Label>
                    <RadioGroupItem id="emdadi-5" value="ه)پیگیری حادثه" className="h-5 w-5" />
                  </div>
                  
                  <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                    formData.emdadiDetail === 'خ)درخواست پشتیبانی(درون استانی)' 
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                  }`}>
                    <Label htmlFor="emdadi-6" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                      <span className="font-medium">درخواست پشتیبانی(درون استانی)</span>
                      <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
                        <Handshake className="h-6 w-6 text-indigo-600" />
                      </div>
                    </Label>
                    <RadioGroupItem id="emdadi-6" value="خ)درخواست پشتیبانی(درون استانی)" className="h-5 w-5" />
                  </div>
                  
                  <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                    formData.emdadiDetail === 'ژ)خارج از محدوده عملیاتی استان' 
                      ? 'border-slate-500 bg-slate-50 dark:bg-slate-900/20' 
                      : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                  }`}>
                    <Label htmlFor="emdadi-7" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                      <span className="font-medium">خارج از محدوده عملیاتی استان</span>
                      <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900/30">
                        <MapPinOff className="h-6 w-6 text-slate-700" />
                      </div>
                    </Label>
                    <RadioGroupItem id="emdadi-7" value="ژ)خارج از محدوده عملیاتی استان" className="h-5 w-5" />
                  </div>
                </RadioGroup>

                {/* Additional fields for operational team dispatch */}
                {formData.emdadiDetail === 'منجر به اعزام تیم عملیاتی' && (
                  <div className="mt-4 space-y-4 p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border-r-4 border-emerald-500">
                    <h4 className="font-semibold text-emerald-700 dark:text-emerald-300 text-right">اطلاعات تکمیلی اعزام تیم عملیاتی</h4>
                    
                    {/* موقعیت منبع اعلام حادثه */}
                    <div className="space-y-2">
                      <Label htmlFor="incidentSourceLocation" className="text-sm font-medium text-right">
                        موقعیت منبع اعلام حادثه
                      </Label>
                      <RadioGroup
                        dir="rtl"
                        value={formData.incidentSourceLocation}
                        onValueChange={(value) => handleInputChange('incidentSourceLocation', value)}
                        className="grid grid-cols-1 md:grid-cols-3 gap-2 text-right"
                      >
                        <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                          formData.incidentSourceLocation === 'حاضر در محل' 
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' 
                            : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                        }`}>
                          <Label htmlFor="location-present" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                            <span className="font-medium">حاضر در محل</span>
                            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                              <MapPin className="h-5 w-5 text-emerald-600" />
                            </div>
                          </Label>
                          <RadioGroupItem id="location-present" value="حاضر در محل" className="h-4 w-4" />
                        </div>
                        
                        <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                          formData.incidentSourceLocation === 'خارج شده از محل' 
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' 
                            : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                        }`}>
                          <Label htmlFor="location-departed" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                            <span className="font-medium">خارج شده از محل</span>
                            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                              <MapPin className="h-5 w-5 text-emerald-600" />
                            </div>
                          </Label>
                          <RadioGroupItem id="location-departed" value="خارج شده از محل" className="h-4 w-4" />
                        </div>
                        
                        <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                          formData.incidentSourceLocation === 'عدم حضور در صحنه' 
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20' 
                            : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                        }`}>
                          <Label htmlFor="location-absent" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                            <span className="font-medium">عدم حضور در صحنه</span>
                            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                              <MapPin className="h-5 w-5 text-emerald-600" />
                            </div>
                          </Label>
                          <RadioGroupItem id="location-absent" value="عدم حضور در صحنه" className="h-4 w-4" />
                        </div>
                      </RadioGroup>
                    </div>

                    {/* منبع اعلام حادثه */}
                    <div className="space-y-2">
                      <Label htmlFor="incidentDeclarationSource" className="text-sm font-medium text-right">
                        منبع اعلام حادثه
                      </Label>
                      <RadioGroup
                        dir="rtl"
                        value={formData.incidentDeclarationSource}
                        onValueChange={(value) => handleInputChange('incidentDeclarationSource', value)}
                        className="grid grid-cols-1 md:grid-cols-2 gap-2 text-right"
                      >
                        <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                          formData.incidentDeclarationSource === 'سازمانی' 
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                            : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                        }`}>
                          <Label htmlFor="source-organizational" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                            <span className="font-medium">سازمانی</span>
                            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                              <Handshake className="h-5 w-5 text-blue-600" />
                            </div>
                          </Label>
                          <RadioGroupItem id="source-organizational" value="سازمانی" className="h-4 w-4" />
                        </div>
                        
                        <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                          formData.incidentDeclarationSource === 'مردمی' 
                            ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                            : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                        }`}>
                          <Label htmlFor="source-public" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                            <span className="font-medium">مردمی</span>
                            <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                              <Users className="h-5 w-5 text-green-600" />
                            </div>
                          </Label>
                          <RadioGroupItem id="source-public" value="مردمی" className="h-4 w-4" />
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Organizational Source Details */}
                    {formData.incidentDeclarationSource === 'سازمانی' && (
                      <div className="space-y-2">
                        <Label htmlFor="organizationalSource" className="text-sm font-medium text-right">
                          نوع سازمان
                        </Label>
                        <Select onValueChange={(value) => handleInputChange('organizationalSource', value)}>
                          <SelectTrigger className="h-10">
                            <SelectValue placeholder="انتخاب نوع سازمان" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="اورژانس">🚑 اورژانس</SelectItem>
                            <SelectItem value="نیروی انتظامی">🚔 نیروی انتظامی</SelectItem>
                            <SelectItem value="آتش نشانی">🔥 آتش نشانی</SelectItem>
                            <SelectItem value="پلیس راه">🛣️ پلیس راه</SelectItem>
                            <SelectItem value="راهداری">🛣️ راهداری</SelectItem>
                            <SelectItem value="فرمانداری">🏛️ فرمانداری</SelectItem>
                            <SelectItem value="مدیریت بحران">⚠️ مدیریت بحران</SelectItem>
                            <SelectItem value="کد عملیاتی">🔢 کد عملیاتی</SelectItem>
                            <SelectItem value="عوامل ستادی و شعب سازمان امدادونجات">🏢 عوامل ستادی و شعب سازمان امدادونجات</SelectItem>
                            <SelectItem value="EOC استان معین">🏢 EOC استان معین</SelectItem>
                            <SelectItem value="فدراسیون های ورزشی">⚽ فدراسیون های ورزشی</SelectItem>
                            <SelectItem value="سایر">❓ سایر</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* Public Source Details */}
                    {formData.incidentDeclarationSource === 'مردمی' && (
                      <div className="space-y-2">
                        <Label htmlFor="publicSource" className="text-sm font-medium text-right">
                          نوع منبع مردمی
                        </Label>
                        <RadioGroup
                          dir="rtl"
                          value={formData.publicSource}
                          onValueChange={(value) => handleInputChange('publicSource', value)}
                          className="grid grid-cols-1 md:grid-cols-2 gap-2 text-right"
                        >
                          <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                            formData.publicSource === 'خود فرد حادثه دیده' 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                              : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                          }`}>
                            <Label htmlFor="public-injured" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                              <span className="font-medium">خود فرد حادثه دیده</span>
                              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                                <Users className="h-5 w-5 text-green-600" />
                              </div>
                            </Label>
                            <RadioGroupItem id="public-injured" value="خود فرد حادثه دیده" className="h-4 w-4" />
                          </div>
                          
                          <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                            formData.publicSource === 'عبوری حاضر در صحنه' 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                              : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                          }`}>
                            <Label htmlFor="public-present" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                              <span className="font-medium">عبوری حاضر در صحنه</span>
                              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                                <MapPin className="h-5 w-5 text-green-600" />
                              </div>
                            </Label>
                            <RadioGroupItem id="public-present" value="عبوری حاضر در صحنه" className="h-4 w-4" />
                          </div>
                          
                          <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                            formData.publicSource === 'عبوری خارج شده از صحنه' 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                              : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                          }`}>
                            <Label htmlFor="public-departed" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                              <span className="font-medium">عبوری خارج شده از صحنه</span>
                              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                                <MapPin className="h-5 w-5 text-green-600" />
                              </div>
                            </Label>
                            <RadioGroupItem id="public-departed" value="عبوری خارج شده از صحنه" className="h-4 w-4" />
                          </div>
                          
                          <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                            formData.publicSource === 'خویشاوندان' 
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                              : 'border-slate-700 bg-background hover:border-slate-300'
                          }`}>
                            <Label htmlFor="public-relatives" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                              <span className="font-medium">خویشاوندان</span>
                              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                                <Users className="h-5 w-5 text-green-600" />
                              </div>
                            </Label>
                            <RadioGroupItem id="public-relatives" value="خویشاوندان" className="h-4 w-4" />
                          </div>
                        </RadioGroup>

                        {/* Relative Type Details */}
                        {formData.publicSource === 'خویشاوندان' && (
                          <div className="space-y-2">
                            <Label htmlFor="relativeType" className="text-sm font-medium text-right">
                              نوع خویشاوندی
                            </Label>
                            <Select onValueChange={(value) => handleInputChange('relativeType', value)}>
                              <SelectTrigger className="h-10">
                                <SelectValue placeholder="انتخاب نوع خویشاوندی" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="والدین">👨‍👩‍👧‍👦 والدین</SelectItem>
                                <SelectItem value="همسر">💑 همسر</SelectItem>
                                <SelectItem value="فرزند">👶 فرزند</SelectItem>
                                <SelectItem value="دوستان">👥 دوستان</SelectItem>
                                <SelectItem value="برادر">👨‍👦 برادر</SelectItem>
                                <SelectItem value="خواهر">👩‍👧 خواهر</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {formData.contactType === 'مزاحم' && (
              <div className="mt-3 space-y-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border-r-4 border-red-500">
                <h4 className="font-semibold text-red-700 dark:text-red-300 text-right">جزئیات تماس مزاحم</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="operatorPhone" className="text-sm font-medium text-right">
                      تلفن داخلی اپراتور
                    </Label>
                    <Input
                      id="operatorPhone"
                      placeholder="مثال: 101"
                      className="h-10 text-right"
                      dir="ltr"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="callTimeInfo" className="text-sm font-medium text-right">
                      اطلاعات زمانی تماس
                    </Label>
                    <Input
                      id="callTimeInfo"
                      placeholder="مثل فرم دیسپچ"
                      className="h-10 text-right"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nuisanceType" className="text-sm font-medium text-right">
                    نوع مزاحمت
                  </Label>
                  <RadioGroup
                    dir="rtl"
                    value={formData.nuisanceType || ''}
                    onValueChange={(value) => handleInputChange('nuisanceType', value)}
                    className="grid grid-cols-1 md:grid-cols-2 gap-2 text-right"
                  >
                    <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                      formData.nuisanceType === 'فحاشی' 
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                        : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                    }`}>
                      <Label htmlFor="nuisance-1" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                        <span className="font-medium">فحاشی</span>
                        <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                          <Ban className="h-5 w-5 text-red-600" />
                        </div>
                      </Label>
                      <RadioGroupItem id="nuisance-1" value="فحاشی" className="h-4 w-4" />
                    </div>
                    
                    <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                      formData.nuisanceType === 'تفریح و سرگرمی' 
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20' 
                        : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                    }`}>
                      <Label htmlFor="nuisance-2" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                        <span className="font-medium">تفریح و سرگرمی</span>
                        <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-900/30">
                          <MoreHorizontal className="h-5 w-5 text-amber-600" />
                        </div>
                      </Label>
                      <RadioGroupItem id="nuisance-2" value="تفریح و سرگرمی" className="h-4 w-4" />
                    </div>
                    
                    <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                      formData.nuisanceType === 'بدون مکالمه' 
                        ? 'border-slate-500 bg-slate-50 dark:bg-slate-900/20' 
                        : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                    }`}>
                      <Label htmlFor="nuisance-3" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                        <span className="font-medium">بدون مکالمه</span>
                        <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900/30">
                          <Phone className="h-5 w-5 text-slate-600" />
                        </div>
                      </Label>
                      <RadioGroupItem id="nuisance-3" value="بدون مکالمه" className="h-4 w-4" />
                    </div>
                    
                    <div className={`flex flex-row-reverse items-center justify-between gap-3 rounded-xl border-2 p-3 transition-all duration-200 cursor-pointer hover:shadow-md ${
                      formData.nuisanceType === 'سایر' 
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                        : 'border-slate-200 dark:border-slate-700 bg-background hover:border-slate-300'
                    }`}>
                      <Label htmlFor="nuisance-4" className="flex-1 cursor-pointer flex items-center gap-3 justify-between">
                        <span className="font-medium">سایر</span>
                        <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                          <MoreHorizontal className="h-5 w-5 text-blue-600" />
                        </div>
                      </Label>
                      <RadioGroupItem id="nuisance-4" value="سایر" className="h-4 w-4" />
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nuisanceCallerNumber" className="text-sm font-medium text-right">
                    شماره تماس گیرنده
                  </Label>
                  <Input
                    id="nuisanceCallerNumber"
                    placeholder="شماره تماس مزاحم"
                    className="h-10 text-right"
                    dir="ltr"
                  />
                </div>
              </div>
            )}
          </div>

          {formData.contactType !== 'مزاحم' && (
            <div >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="incidentType" className="text-sm font-medium text-right">
                نوع حادثه *
              </Label>
              <Select onValueChange={(value) => handleInputChange('incidentType', value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="انتخاب نوع حادثه" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="پزشکی">🚑 اورژانس پزشکی</SelectItem>
                  <SelectItem value="آتش‌سوزی">🔥 آتش‌سوزی</SelectItem>
                  <SelectItem value="تصادف">🚗 تصادف رانندگی</SelectItem>
                  <SelectItem value="جرم">🚔 جرم در حال وقوع</SelectItem>
                  <SelectItem value="مواد خطرناک">☢️ مواد خطرناک</SelectItem>
                  <SelectItem value="بلایای طبیعی">🌪️ بلایای طبیعی</SelectItem>
                  <SelectItem value="سایر">❓ سایر موارد</SelectItem>
                </SelectContent>
              </Select>
              {formData.incidentType && (
                <span className={`text-sm font-medium ${getIncidentTypeColor(formData.incidentType)} text-right block`}>
                  حادثه {formData.incidentType}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority" className="text-sm font-medium text-right">
                سطح اولویت *
              </Label>
              <Select onValueChange={(value) => handleInputChange('priority', value)}>
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="انتخاب اولویت" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="P1">P1 - تهدید کننده حیات</SelectItem>
                  <SelectItem value="P2">P2 - اولویت بالا</SelectItem>
                  <SelectItem value="P3">P3 - اولویت متوسط</SelectItem>
                  <SelectItem value="P4">P4 - اولویت پایین</SelectItem>
                  <SelectItem value="P5">P5 - صرفاً اطلاع‌رسانی</SelectItem>
                </SelectContent>
              </Select>
              {formData.priority && (
                <span className={`text-sm font-semibold ${getPriorityColor(formData.priority)} text-right block`}>
                  اولویت {formData.priority}
                </span>
              )}
            </div>
          </div>

          {/* بخش موقعیت */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2 justify-end">
              <span>موقعیت مکانی *</span>
              <MapPin className="h-4 w-4" />
            </Label>
            
            {amlLocation && (
              <div className="flex items-center gap-2 p-2 bg-active-call/10 rounded-md border border-active-call/20">
                <span className="text-sm text-active-call font-medium">
                  📍 موقعیت از BTS دریافت شد
                </span>
                <MapPin className="h-4 w-4 text-active-call" />
              </div>
            )}
            
            <Input
              placeholder="آدرس خیابان یا توضیحات مکان"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="h-11 text-right"
            />
            
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="طول جغرافیایی"
                value={formData.longitude}
                onChange={(e) => handleInputChange('longitude', e.target.value)}
                className="h-10 text-right"
              />
              <Input
                placeholder="عرض جغرافیایی"
                value={formData.latitude}
                onChange={(e) => handleInputChange('latitude', e.target.value)}
                className="h-10 text-right"
              />
            </div>

            <div className="flex justify-end">
              <Button
                variant="outline"
                className="h-10 min-w-[180px]"
                disabled={isLoadingLocation}
                onClick={() => {
                  setIsLoadingLocation(true);
                  const newPosition: [number, number] = [35.6892, 51.3890];
                  
                  // Simulate BTS location request delay
                  setTimeout(() => {
                    setMockPosition(newPosition);
                    setFormData(prev => ({
                      ...prev,
                      latitude: String(newPosition[0]),
                      longitude: String(newPosition[1])
                    }));
                    setIsLoadingLocation(false);
                    setShouldFlyToMarker(true); // Enable flyTo for button-triggered coordinates
                  }, 2000); // 2 second delay to simulate BTS request
                }}
              >
                {isLoadingLocation ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                    در حال دریافت موقعیت از BTS
                  </>
                ) : (
                  'دریافت موقعیت'
                )}
              </Button>
            </div>

            {/* نقشه و نشانگر ضربانی */}
            <div className="h-64 md:h-80 overflow-hidden rounded-lg border">
              <Map 
                key={`${mockPosition?.[0]}-${mockPosition?.[1]}`}
                position={parseLatLng() ?? mockPosition}
                onPositionChange={(newPosition) => {
                  setMockPosition(newPosition);
                  setFormData(prev => ({
                    ...prev,
                    latitude: String(newPosition[0]),
                    longitude: String(newPosition[1])
                  }));
                  setShouldFlyToMarker(false); // Disable flyTo for user interactions
                }}
                shouldFlyTo={shouldFlyToMarker}
              />
            </div>
          </div>

          {/* اطلاعات تماس گیرنده */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="callerNumber" className="text-sm font-medium text-right">
                شماره تماس گیرنده *
              </Label>
              <Input
                id="callerNumber"
                placeholder="09123456789"
                value={formData.callerNumber}
                onChange={(e) => handleInputChange('callerNumber', e.target.value)}
                className="h-11 text-right"
                dir="ltr"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="callerName" className="text-sm font-medium text-right">
                نام تماس گیرنده
              </Label>
              <Input
                id="callerName"
                placeholder="نام و نام خانوادگی"
                value={formData.callerName}
                onChange={(e) => handleInputChange('callerName', e.target.value)}
                className="h-11 text-right"
              />
            </div>
          </div>
            </div>
          )}
        </div>

        {/* جزئیات تکمیلی - قابل گسترش */}
        <Collapsible open={showDetails} onOpenChange={setShowDetails}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" className="w-full justify-between h-11">
              <span>{showDetails ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}</span>
              <span>جزئیات تکمیلی</span>
            </Button>
          </CollapsibleTrigger>
          
          <CollapsibleContent className="space-y-4 mt-4">
            <div className="space-y-4 p-4 bg-muted/30 rounded-lg">
              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium text-right">
                  توضیحات حادثه
                </Label>
                <Textarea
                  id="description"
                  placeholder="شرح کامل و دقیق حادثه..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="min-h-[100px] resize-none text-right"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="victims" className="text-sm font-medium flex items-center gap-2 justify-end">
                    <span>تعداد مجروحان</span>
                    <Users className="h-4 w-4" />
                  </Label>
                  <Select onValueChange={(value) => handleInputChange('victims', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="انتخاب کنید" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">0 - بدون مجروح</SelectItem>
                      <SelectItem value="1">1 نفر</SelectItem>
                      <SelectItem value="2-5">2 تا 5 نفر</SelectItem>
                      <SelectItem value="6-10">6 تا 10 نفر</SelectItem>
                      <SelectItem value="10+">بیش از 10 نفر</SelectItem>
                      <SelectItem value="unknown">نامشخص</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timeOfIncident" className="text-sm font-medium flex items-center gap-2 justify-end">
                    <span>زمان وقوع حادثه</span>
                    <Clock className="h-4 w-4" />
                  </Label>
                  <Input
                    id="timeOfIncident"
                    type="datetime-local"
                    value={formData.timeOfIncident}
                    onChange={(e) => handleInputChange('timeOfIncident', e.target.value)}
                    className="text-right"
                    dir="ltr"
                  />
                </div>
              </div>

              {/* Incident Type Specific Fields */}
              {formData.incidentType && (
                <div className="space-y-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-r-4 border-blue-500">
                  <h4 className="font-semibold text-blue-700 dark:text-blue-300 text-right">جزئیات خاص نوع حادثه: {formData.incidentType}</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="numberOfInjured" className="text-sm font-medium text-right">
                        تعداد افراد حادثه دیده (الزامی)
                      </Label>
                      <Input
                        id="numberOfInjured"
                        type="number"
                        min="0"
                        placeholder="تعداد افراد"
                        value={formData.numberOfInjured}
                        onChange={(e) => handleInputChange('numberOfInjured', e.target.value)}
                        className="h-10 text-right"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numberOfVehicles" className="text-sm font-medium text-right">
                        تعداد خودروهای درگیر
                      </Label>
                      <Input
                        id="numberOfVehicles"
                        type="number"
                        min="0"
                        placeholder="تعداد خودروها"
                        value={formData.numberOfVehicles}
                        onChange={(e) => handleInputChange('numberOfVehicles', e.target.value)}
                        className="h-10 text-right"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numberOfTrapped" className="text-sm font-medium text-right">
                        تعداد افراد محبوس شده
                      </Label>
                      <Input
                        id="numberOfTrapped"
                        type="number"
                        min="0"
                        placeholder="تعداد افراد محبوس"
                        value={formData.numberOfTrapped}
                        onChange={(e) => handleInputChange('numberOfTrapped', e.target.value)}
                        className="h-10 text-right"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numberOfHouses" className="text-sm font-medium text-right">
                        تعداد منازل درگیر
                      </Label>
                      <Input
                        id="numberOfHouses"
                        type="number"
                        min="0"
                        placeholder="تعداد منازل"
                        value={formData.numberOfHouses}
                        onChange={(e) => handleInputChange('numberOfHouses', e.target.value)}
                        className="h-10 text-right"
                      />
                    </div>
                  </div>

                  {/* Main Complaint - Only show if 1 injured person */}
                  {formData.numberOfInjured === "1" && (
                    <div className="space-y-2">
                      <Label htmlFor="mainComplaint" className="text-sm font-medium text-right">
                        شکایت اصلی
                      </Label>
                      <Textarea
                        id="mainComplaint"
                        placeholder="شکایت اصلی مصدوم..."
                        value={formData.mainComplaint}
                        onChange={(e) => handleInputChange('mainComplaint', e.target.value)}
                        className="min-h-[80px] resize-none text-right"
                      />
                    </div>
                  )}

                  {/* Cooperating Organizations */}
                  <div className="space-y-2">
                    <Label htmlFor="cooperatingOrganizations" className="text-sm font-medium text-right">
                      ارگانهای همکار حاضر در صحنه حادثه
                    </Label>
                    <Select onValueChange={(value) => handleInputChange('cooperatingOrganizations', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="انتخاب ارگان همکار" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="اورژانس">🚑 اورژانس</SelectItem>
                        <SelectItem value="نیروی انتظامی">🚔 نیروی انتظامی</SelectItem>
                        <SelectItem value="آتش نشانی">🔥 آتش نشانی</SelectItem>
                        <SelectItem value="پلیس راه">🛣️ پلیس راه</SelectItem>
                        <SelectItem value="راهداری">🛣️ راهداری</SelectItem>
                        <SelectItem value="فرمانداری">🏛️ فرمانداری</SelectItem>
                        <SelectItem value="مدیریت بحران">⚠️ مدیریت بحران</SelectItem>
                        <SelectItem value="سازمان امدادونجات">🏢 سازمان امدادونجات</SelectItem>
                        <SelectItem value="هلال احمر">🔴 هلال احمر</SelectItem>
                        <SelectItem value="سایر">❓ سایر</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Repeatable Victims Section */}
              <div className="space-y-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border-r-4 border-red-500">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-red-700 dark:text-red-300 text-right">اطلاعات حادثه دیدگان</h4>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const newVictim = {
                        id: Date.now(),
                        name: "",
                        gender: "",
                        age: "",
                        contactNumber: ""
                      };
                      setFormData(prev => ({
                        ...prev,
                        victimsList: [...prev.victimsList, newVictim]
                      }));
                    }}
                    className="h-8 px-3 text-xs"
                  >
                    + افزودن حادثه دیده
                  </Button>
                </div>

                {formData.victimsList.length === 0 && (
                  <div className="text-center py-4 text-gray-500 text-sm">
                    هیچ حادثه دیده‌ای ثبت نشده است
                  </div>
                )}

                {formData.victimsList.map((victim, index) => (
                  <div key={victim.id} className="p-4 bg-white/50 dark:bg-white/10 rounded-lg border border-red-200 dark:border-red-700">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-medium text-red-700 dark:text-red-300 text-right">
                        حادثه دیده {index + 1}
                      </h5>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setFormData(prev => ({
                            ...prev,
                            victimsList: prev.victimsList.filter((_, i) => i !== index)
                          }));
                        }}
                        className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-right">
                          * نام و نام خانوادگی
                        </Label>
                        <Input
                          placeholder="نام و نام خانوادگی"
                          value={victim.name}
                          onChange={(e) => {
                            const updatedVictims = [...formData.victimsList];
                            updatedVictims[index].name = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              victimsList: updatedVictims
                            }));
                          }}
                          className="h-10 text-right"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-right">
                          جنسیت
                        </Label>
                        <RadioGroup
                          value={victim.gender}
                          onValueChange={(value) => {
                            const updatedVictims = [...formData.victimsList];
                            updatedVictims[index].gender = value;
                            setFormData(prev => ({
                              ...prev,
                              victimsList: updatedVictims
                            }));
                          }}
                          className="flex flex-col space-y-2"
                        >
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <RadioGroupItem value="مرد" id={`gender-male-${index}`} />
                            <Label htmlFor={`gender-male-${index}`} className="text-sm cursor-pointer">
                              👨 مرد
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2 space-x-reverse">
                            <RadioGroupItem value="زن" id={`gender-female-${index}`} />
                            <Label htmlFor={`gender-female-${index}`} className="text-sm cursor-pointer">
                              👩 زن
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-right">
                          سن
                        </Label>
                        <Input
                          type="number"
                          min="0"
                          max="120"
                          placeholder="سن"
                          value={victim.age}
                          onChange={(e) => {
                            const updatedVictims = [...formData.victimsList];
                            updatedVictims[index].age = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              victimsList: updatedVictims
                            }));
                          }}
                          className="h-10 text-right"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-right">
                          * شماره تماس
                        </Label>
                        <Input
                          placeholder="شماره تماس"
                          value={victim.contactNumber}
                          onChange={(e) => {
                            const updatedVictims = [...formData.victimsList];
                            updatedVictims[index].contactNumber = e.target.value;
                            setFormData(prev => ({
                              ...prev,
                              victimsList: updatedVictims
                            }));
                          }}
                          className="h-10 text-right"
                          dir="ltr"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
        

        {/* دکمه‌های عملیات */}
        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1 h-12">
            ذخیره پیش‌نویس
          </Button>
          <Button className="flex-1 h-12 bg-emergency hover:bg-emergency/90 text-emergency-foreground">
            ثبت گزارش حادثه
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};