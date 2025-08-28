import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MapPin, AlertTriangle, Clock, Users, ChevronDown, ChevronUp, Phone, LifeBuoy, Ban, Handshake, MoreHorizontal, XCircle, Copy, MapPinOff } from "lucide-react";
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
    emdadiDetail: ""
  });

  const [showDetails, setShowDetails] = useState(false);
  const [amlLocation, setAmlLocation] = useState(true);

  const parseLatLng = (): [number, number] | null => {
    const lat = parseFloat(formData.latitude);
    const lng = parseFloat(formData.longitude);
    if (!isNaN(lat) && !isNaN(lng)) return [lat, lng];
    return null;
  };

  const mockPosition: [number, number] = [35.6892, 51.3890];

  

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
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-right"
            >
              <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                <Label htmlFor="contactType-emdadi" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                  <span>امدادی</span>
                  <LifeBuoy className="h-4 w-4 text-emerald-600" />
                </Label>
                <RadioGroupItem id="contactType-emdadi" value="امدادی" />
              </div>

              <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                <Label htmlFor="contactType-mazahim" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                  <span>مزاحم</span>
                  <Ban className="h-4 w-4 text-red-600" />
                </Label>
                <RadioGroupItem id="contactType-mazahim" value="مزاحم" />
              </div>

              <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                <Label htmlFor="contactType-orgs" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                  <span>سازمان های همکار</span>
                  <Handshake className="h-4 w-4 text-blue-600" />
                </Label>
                <RadioGroupItem id="contactType-orgs" value="سازمان های همکار" />
              </div>

              <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                <Label htmlFor="contactType-other" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                  <span>سایر</span>
                  <MoreHorizontal className="h-4 w-4 text-slate-600" />
                </Label>
                <RadioGroupItem id="contactType-other" value="سایر" />
              </div>

              <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                <Label htmlFor="contactType-failed" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                  <span>ناموفق</span>
                  <XCircle className="h-4 w-4 text-amber-600" />
                </Label>
                <RadioGroupItem id="contactType-failed" value="ناموفق" />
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
                  className="grid grid-cols-1 gap-2 text-right"
                >
                  <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                    <Label htmlFor="emdadi-1" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                      <span>منجر به اعزام تیم عملیاتی</span>
                      <Users className="h-4 w-4 text-emerald-600" />
                    </Label>
                    <RadioGroupItem id="emdadi-1" value="منجر به اعزام تیم عملیاتی" />
                  </div>
                  <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                    <Label htmlFor="emdadi-2" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                      <span>راهنمایی و هماهنگی</span>
                      <Phone className="h-4 w-4 text-blue-600" />
                    </Label>
                    <RadioGroupItem id="emdadi-2" value="ب)راهنمایی و هماهنگی" />
                  </div>
                  <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                    <Label htmlFor="emdadi-3" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                      <span>لغو مأموریت</span>
                      <XCircle className="h-4 w-4 text-red-600" />
                    </Label>
                    <RadioGroupItem id="emdadi-3" value="ج)لغو مأموریت" />
                  </div>
                  <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                    <Label htmlFor="emdadi-4" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                      <span>اعلام حادثه تکراری</span>
                      <Copy className="h-4 w-4 text-slate-600" />
                    </Label>
                    <RadioGroupItem id="emdadi-4" value="د)اعالم حادثه تکراری" />
                  </div>
                  <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                    <Label htmlFor="emdadi-5" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                      <span>پیگیری حادثه</span>
                      <Clock className="h-4 w-4 text-amber-600" />
                    </Label>
                    <RadioGroupItem id="emdadi-5" value="ه)پیگیری حادثه" />
                  </div>
                  <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                    <Label htmlFor="emdadi-6" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                      <span>درخواست پشتیبانی(درون استانی)</span>
                      <Handshake className="h-4 w-4 text-indigo-600" />
                    </Label>
                    <RadioGroupItem id="emdadi-6" value="خ)درخواست پشتیبانی(درون استانی)" />
                  </div>
                  <div className="flex flex-row-reverse items-center justify-between gap-2 rounded-md border p-3 bg-background">
                    <Label htmlFor="emdadi-7" className="flex-1 cursor-pointer flex items-center gap-2 justify-end">
                      <span>خارج از محدوده عملیاتی استان</span>
                      <MapPinOff className="h-4 w-4 text-slate-700" />
                    </Label>
                    <RadioGroupItem id="emdadi-7" value="ژ)خارج از محدوده عملیاتی استان" />
                  </div>
                </RadioGroup>
              </div>
            )}
          </div>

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
                  📍 موقعیت از AML دریافت شد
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
                className="h-10"
                onClick={() => {
                  setFormData(prev => ({
                    ...prev,
                    latitude: String(mockPosition[0]),
                    longitude: String(mockPosition[1])
                  }));
                }}
              >
                دریافت موقعیت
              </Button>
            </div>

            {/* نقشه و نشانگر ضربانی */}
            <div className="h-64 md:h-80 overflow-hidden rounded-lg border">
              <Map position={{ id: '1', coordinates: parseLatLng() ?? mockPosition,status: 'available'   }} />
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

        {/* جزئیات تکمیلی - قابل گسترش */}
        <Collapsible open={showDetails} >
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