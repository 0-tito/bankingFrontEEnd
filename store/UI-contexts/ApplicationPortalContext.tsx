"use client";
import React, {
    createContext,
    useState,
    useEffect,
    ReactNode
} from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import applicationPortalSchema from "../../src/util/applicationPortalSchema";

type applicationPortalFormData = z.infer<typeof applicationPortalSchema>

interface applicationPortalPropsType {
    applicationPortalForm: ReturnType<typeof useForm<applicationPortalFormData >>;
    onApplicationSubmit: (data: applicationPortalFormData) => Promise<void>;
}

export const ApplicationPortalContext = createContext({
    applicationPortalForm: {} as any,
    onApplicationSubmit: async () => { },
})

export default function ApplicationPortalContextPorvider({ children }: { children: ReactNode }) {
    //ApplicationPortal form
    const applicationPortalForm = useForm<applicationPortalFormData>({
        resolver: zodResolver(applicationPortalSchema),
    });

    const onApplicationSubmit = async (data: applicationPortalFormData) => {
        console.log("🟢 application portal Form submitted:", data);
    };

    const ctxValue : applicationPortalPropsType = {
        applicationPortalForm,
        onApplicationSubmit
    }

    return (
        <ApplicationPortalContext.Provider value={ctxValue}>
            {children}
        </ApplicationPortalContext.Provider>
    );
}