import React, { useState, useEffect } from "react";
import { Home, FileText, User, Package } from "lucide-react";
import LandingScreen from "./components/LandingScreen";
import LoginScreen from "./components/LoginScreen";
import RoleSelectionScreen from "./components/RoleSelectionScreen";
import DashboardScreen from "./components/DashboardScreen";
import MyFlatsScreen from "./components/MyFlatsScreen";
import AddFlatScreen from "./components/AddFlatScreen";
import ItemSelectionScreen from "./components/ItemSelectionScreen";
import AffidavitPreviewScreen from "./components/AffidavitPreviewScreen";
import SubscriptionPaymentScreen from "./components/SubscriptionPaymentScreen";
import SuccessScreen from "./components/SuccessScreen";
import DocumentsScreen from "./components/DocumentsScreen";
import ProfileScreen from "./components/ProfileScreen";

type Screen =
  | "landing"
  | "login"
  | "role-selection"
  | "dashboard"
  | "flats"
  | "add-flat"
  | "items"
  | "affidavit"
  | "payment"
  | "success"
  | "documents"
  | "profile";

export interface User {
  id: string;
  phone: string;
  name: string;
  role: "owner" | "student" | null;
}

export interface Item {
  id: string;
  name: string;
  selected: boolean;
  value: number;
  quantity: number;
  isCustom?: boolean;
  photos?: string[];
  condition: string;
  monthlyFee: number;
}

export interface Flat {
  id: string;
  name: string;
  address: string;
  ownerName: string;
  studentNames: string[];
  items: Item[];
  subscriptionActive: boolean;
  createdDate: string;
}

export interface Affidavit {
  id: string;
  flatId: string;
  flatName: string;
  date: string;
  totalValue: number;
  monthlyFee: number;
}

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("landing");
  const [user, setUser] = useState<User | null>(null);
  const [flats, setFlats] = useState<Flat[]>([]);
  const [currentFlat, setCurrentFlat] = useState<Flat | null>(
    null,
  );
  const [affidavits, setAffidavits] = useState<Affidavit[]>([]);
  const [bottomNavActive, setBottomNavActive] =
    useState<string>("home");

  // Navigation functions
  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleLogin = (phone: string, name: string) => {
    const newUser: User = {
      id: Date.now().toString(),
      phone,
      name,
      role: null,
    };
    setUser(newUser);
    navigate("role-selection");
  };

  const handleRoleSelection = (role: "owner" | "student") => {
    if (user) {
      setUser({ ...user, role });
      navigate("dashboard");
    }
  };

  const handleAddFlat = (
    flat: Omit<Flat, "id" | "createdDate">,
  ) => {
    const newFlat: Flat = {
      ...flat,
      id: Date.now().toString(),
      createdDate: new Date().toISOString(),
    };
    setFlats([...flats, newFlat]);
    setCurrentFlat(newFlat);
    navigate("items");
  };

  const handleItemsUpdate = (items: Item[]) => {
    if (currentFlat) {
      const updatedFlat = { ...currentFlat, items };
      setCurrentFlat(updatedFlat);
      navigate("affidavit");
    }
  };

  const handlePaymentSuccess = () => {
    if (currentFlat) {
      const updatedFlat = {
        ...currentFlat,
        subscriptionActive: true,
      };
      const flatIndex = flats.findIndex(
        (f) => f.id === currentFlat.id,
      );
      const updatedFlats = [...flats];
      if (flatIndex >= 0) {
        updatedFlats[flatIndex] = updatedFlat;
      } else {
        updatedFlats.push(updatedFlat);
      }
      setFlats(updatedFlats);

      // Create affidavit
      const newAffidavit: Affidavit = {
        id: Date.now().toString(),
        flatId: updatedFlat.id,
        flatName: updatedFlat.name,
        date: new Date().toLocaleDateString("en-IN"),
        totalValue: updatedFlat.items.reduce(
          (sum, item) =>
            item.selected ? sum + item.value * (item.quantity || 1) : sum,
          0,
        ),
        monthlyFee: updatedFlat.items.reduce(
          (sum, item) =>
            item.selected ? sum + item.monthlyFee : sum,
          0,
        ),
      };
      setAffidavits([...affidavits, newAffidavit]);

      navigate("success");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setFlats([]);
    setCurrentFlat(null);
    setAffidavits([]);
    setBottomNavActive("home");
    navigate("landing");
  };

  const handleBottomNav = (tab: string) => {
    setBottomNavActive(tab);
    switch (tab) {
      case "home":
        navigate("dashboard");
        break;
      case "items":
        navigate("flats");
        break;
      case "documents":
        navigate("documents");
        break;
      case "profile":
        navigate("profile");
        break;
    }
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case "landing":
        return (
          <LandingScreen onNavigate={() => navigate("login")} />
        );
      case "login":
        return <LoginScreen onLogin={handleLogin} />;
      case "role-selection":
        return (
          <RoleSelectionScreen
            onRoleSelect={handleRoleSelection}
          />
        );
      case "dashboard":
        return (
          <DashboardScreen
            user={user!}
            flats={flats}
            affidavits={affidavits}
            onNavigate={navigate}
          />
        );
      case "flats":
        return (
          <MyFlatsScreen
            flats={flats}
            onAddFlat={() => navigate("add-flat")}
            onSelectFlat={(flat) => {
              setCurrentFlat(flat);
              navigate("items");
            }}
          />
        );
      case "add-flat":
        return (
          <AddFlatScreen
            onSubmit={handleAddFlat}
            onBack={() => navigate("flats")}
          />
        );
      case "items":
        return (
          <ItemSelectionScreen
            flat={currentFlat}
            onContinue={handleItemsUpdate}
            onBack={() => navigate("flats")}
          />
        );
      case "affidavit":
        return (
          <AffidavitPreviewScreen
            flat={currentFlat!}
            onConfirm={() => navigate("payment")}
            onEdit={() => navigate("items")}
          />
        );
      case "payment":
        return (
          <SubscriptionPaymentScreen
            flat={currentFlat!}
            user={user!}
            onPaymentSuccess={handlePaymentSuccess}
            onBack={() => navigate("affidavit")}
          />
        );
      case "success":
        return (
          <SuccessScreen
            onDownload={() => {}}
            onDashboard={() => navigate("dashboard")}
          />
        );
      case "documents":
        return (
          <DocumentsScreen
            affidavits={affidavits}
            flats={flats}
          />
        );
      case "profile":
        return (
          <ProfileScreen
            user={user!}
            flats={flats}
            onLogout={handleLogout}
          />
        );
      default:
        return (
          <LandingScreen onNavigate={() => navigate("login")} />
        );
    }
  };

  const showBottomNav =
    user &&
    currentScreen !== "landing" &&
    currentScreen !== "login" &&
    currentScreen !== "role-selection" &&
    currentScreen !== "add-flat" &&
    currentScreen !== "items" &&
    currentScreen !== "affidavit" &&
    currentScreen !== "payment" &&
    currentScreen !== "success";

  return (
    <div className="min-h-screen bg-slate-50">
      {renderScreen()}

      {showBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 pb-safe">
          <div className="max-w-md mx-auto flex justify-around items-center h-16">
            <button
              onClick={() => handleBottomNav("home")}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 ${
                bottomNavActive === "home"
                  ? "text-blue-600"
                  : "text-slate-600"
              }`}
            >
              <Home size={24} />
              <span className="text-xs font-medium">Home</span>
            </button>
            <button
              onClick={() => handleBottomNav("items")}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 ${
                bottomNavActive === "items"
                  ? "text-blue-600"
                  : "text-slate-600"
              }`}
            >
              <Package size={24} />
              <span className="text-xs font-medium">Flats</span>
            </button>
            <button
              onClick={() => handleBottomNav("documents")}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 ${
                bottomNavActive === "documents"
                  ? "text-blue-600"
                  : "text-slate-600"
              }`}
            >
              <FileText size={24} />
              <span className="text-xs font-medium">
                Documents
              </span>
            </button>
            <button
              onClick={() => handleBottomNav("profile")}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 ${
                bottomNavActive === "profile"
                  ? "text-blue-600"
                  : "text-slate-600"
              }`}
            >
              <User size={24} />
              <span className="text-xs font-medium">
                Profile
              </span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}