"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode
} from "react";
export const dynamic = "force-dynamic";

interface Contact {
  phone: string | null;
  instagram: string | null;
  linkedin: string | null;
  whatsapp: string | null;
  googleshare: string | null;
  facebook: string | null;
  email: string | null;
  address: string | null;
  map: string | null;
}
export interface LayoutResponse {
  contact: Contact | null;
  address2:string | null;
  service:{
    id:number,
    title:string,
    slug:string,
  }[];
}

interface LayoutContextType {
  layoutData: LayoutResponse | null;
  loading: boolean;
}

const LayoutContext = createContext<LayoutContextType>({
  layoutData: null,
  loading: true,
});

export function LayoutProvider({
  children,
  initialData = null,
}: {
  children: ReactNode;
  initialData?: LayoutResponse | null;
}) {
  const [layoutData, setLayoutData] = useState<LayoutResponse | null>(initialData);
  const [loading, setLoading] = useState(!initialData);

  useEffect(() => {
    if (initialData) return;

    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "/api";

    fetch(`${baseUrl}/layout`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Layout request failed with status ${res.status}`);
        }
        return res.json() as Promise<LayoutResponse>;
      })
      .then((layoutRes) => {
        setLayoutData({
          service: layoutRes.service ?? [],
          address2: layoutRes.address2 ?? null,
          contact: layoutRes.contact ?? null,
        });
        setLoading(false);
      })
      .catch((error) => {
        console.error("Layout Fetch Error:", error);
        setLoading(false);
      });
  }, [initialData]);

  return (
    <LayoutContext.Provider value={{ layoutData, loading }}>
      {children}
    </LayoutContext.Provider>
  );
}

export const useLayoutData = () => useContext(LayoutContext);