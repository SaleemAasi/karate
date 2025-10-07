'use client';

import { Box } from "@mui/material";
import Sidebar from "@/components/Sidebar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar (fixed left) */}
      <Sidebar role="admin" />

      {/* Main content area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          ml: { xs: 0, md: "260px" }, // ✅ prevent content overlap with sidebar
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
