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
import checkingAccountSchema from "../../src/util/checkingAccountSchema";
import savingsAccountSchema from "../../src/util/savingsAccountSchema";
import certificateOfDepositSchema from "../../src/util/certificateOfDepositSchema";


type checkingAccountFormData = z.infer<typeof checkingAccountSchema>
type savingsAccountFormDate = z.infer<typeof savingsAccountSchema>
type certificateOfDepositFormData = z.infer<typeof certificateOfDepositSchema>


interface createBankAccountPropsType {
    checkingAccountForm: ReturnType<typeof useForm<checkingAccountFormData>>;
    savingsAccountForm: ReturnType<typeof useForm<savingsAccountFormDate>>;
    certificateOfDepositForm: ReturnType<typeof useForm<certificateOfDepositFormData>>;
    onCheckingFormSubmit: (date: checkingAccountFormData) => Promise<void>;
    onSavingsAccountFormSubmit: (data: savingsAccountFormDate) => Promise<void>;
    onCertificateOfDepositFormSubmit: (data: certificateOfDepositFormData) => Promise<void>;
}


export const createBankAccountContext = createContext<createBankAccountPropsType>({
    checkingAccountForm: {} as any,
    savingsAccountForm: {} as any,
    certificateOfDepositForm: {} as any,
    onCheckingFormSubmit: async () => { },
    onSavingsAccountFormSubmit: async () => { },
    onCertificateOfDepositFormSubmit: async () => { },
})


export default function CreateBankAccountContextPorvider({ children } : { children: ReactNode }){
    //checking account form 
    const checkingAccountForm = useForm<checkingAccountFormData>({
        resolver: zodResolver(checkingAccountSchema),
    });

   // savings account form
    const savingsAccountForm = useForm<savingsAccountFormDate>({
        resolver: zodResolver(savingsAccountSchema),
    });

   // certificate of deposit form 
    const certificateOfDepositForm = useForm<certificateOfDepositFormData>({
        resolver: zodResolver(certificateOfDepositSchema),
    });

    const onCheckingFormSubmit = async (data: checkingAccountFormData) => {
         console.log("🟢 checking account Form submitted:", data);
    };
 
    const onCertificateOfDepositFormSubmit = async (data : certificateOfDepositFormData) => {
        console.log("🟢 certificate of deposit  Form submitted:", data);
    }

   const onSavingsAccountFormSubmit =  async (data: savingsAccountFormDate) => {
    console.log("🟢 savings account Form submitted:", data);
   }

    const ctxValue: createBankAccountPropsType = {
      certificateOfDepositForm,
      checkingAccountForm,
      savingsAccountForm,
      onCertificateOfDepositFormSubmit,
      onSavingsAccountFormSubmit,
      onCheckingFormSubmit
    }


    return <createBankAccountContext.Provider value={ctxValue}>
        {children}
    </createBankAccountContext.Provider>
    ;
}