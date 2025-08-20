'use client'
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";

interface GeneralSubmitButtonProps {
    text: string;
    variant: "default" | "outline";
    width?: string;
    icon?: React.ReactNode;
}

export function SubmitButtons({ text, variant, width, icon }: GeneralSubmitButtonProps) {
    const { pending } = useFormStatus()

    return (

        <Button variant={variant} className={width}>
            {pending ? (
                <>
                <Loader2 className='size-4 animate-spin' />
                <span>Submitting...</span>
                </>
            ) : (
                <>
                {icon && <div>{icon}</div>}
                <span>{text}</span>
                </>
            )
            }

        </Button>
    )
}
