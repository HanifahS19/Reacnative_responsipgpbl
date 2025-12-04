// app/LikeBookmarkContext.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

interface LikeBookmarkContextValue {
  likes: Record<string, boolean>;
  bookmarks: Record<string, boolean>;
  toggleLike: (id: string) => void;
  toggleBookmark: (id: string) => void;
}

const LikeBookmarkContext = createContext<LikeBookmarkContextValue | undefined>(
  undefined
);

export const useLikeBookmark = () => {
  const ctx = useContext(LikeBookmarkContext);
  if (!ctx) {
    throw new Error("useLikeBookmark must be used within LikeBookmarkProvider");
  }
  return ctx;
};

interface Props {
  children: ReactNode;
}

export const LikeBookmarkProvider: React.FC<Props> = ({ children }) => {
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) => {
    setLikes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <LikeBookmarkContext.Provider
      value={{ likes, bookmarks, toggleLike, toggleBookmark }}
    >
      {children}
    </LikeBookmarkContext.Provider>
  );
};
