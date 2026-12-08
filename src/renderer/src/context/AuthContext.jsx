import { createContext, useContext, useState } from "react";
import { Navigate } from "react-router";
import usersSeed from "../data/users.json";

const KEY_BARU = "twintech_users_baru";
const KEY_SESI = "twintech_sesi";

export const AuthContext = createContext("");

function baca(key, fallback) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data ? data : fallback;
  } catch {
    return fallback;
  }
}

function semuaUser() {
  return [...usersSeed, ...baca(KEY_BARU, [])];
}

export default function Auth({ children }) {
  const [sesi, setSesi] = useState(baca(KEY_SESI, null));
  const [isLoginError, setIsLoginError] = useState(false);
  const [registerError, setRegisterError] = useState("");

  function login(email, sandi) {
    const user = semuaUser().find(
      (u) => u.email.toLowerCase() == email.toLowerCase() && u.sandi == sandi
    );
    if (user) {
      const data = { id: user.id, nama: user.nama, email: user.email, role: user.role };
      localStorage.setItem(KEY_SESI, JSON.stringify(data));
      setSesi(data);
      setIsLoginError(false);
      return true;
    } else {
      setIsLoginError(true);
    }
  }

  function register(nama, email, sandi) {
    if (nama != "" && email != "" && sandi != "") {
      const users = semuaUser();
      // cek apakah email unik
      const emailFound = users.find((u) => u.email.toLowerCase() == email.toLowerCase());
      if (emailFound) {
        setRegisterError("Email ini sudah terdaftar. Silakan masuk.");
      } else {
        const newId = Math.max(0, ...users.map((u) => u.id)) + 1;
        const newUser = {
          id: newId,
          nama,
          email,
          sandi,
          role: "member",
          telepon: "",
          alamat: [],
        };
        const userBaru = [...baca(KEY_BARU, []), newUser];
        localStorage.setItem(KEY_BARU, JSON.stringify(userBaru));
        setRegisterError("");
        return true;
      }
    } else {
      setRegisterError("Semua input harus diisi");
    }
  }

  function logout() {
    localStorage.removeItem(KEY_SESI);
    setSesi(null);
  }

  const auth = { sesi, login, isLoginError, register, registerError, logout, daftarUser: semuaUser };

  return <AuthContext.Provider value={auth}>
    {children}
  </AuthContext.Provider>
}

export function ProtectedRoute({ element }) {
  const { sesi } = useContext(AuthContext);
  if (sesi) {
    return element;
  }
  else {
    return <Navigate to="/login" />
  }
}