import type { TextareaHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { ErrorMessage, Group, Label } from "../group/Group.tsx";
import Textarea from "./Textarea.tsx";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    errorMessage?: string;
    id?: string;
    registerObj?: UseFormRegisterReturn;
}

function TextareaGroup({ label, errorMessage, registerObj, id, ...x }: Props) {
    return (
        <Group>
            {label && <Label htmlFor={id}>{label}</Label>}
            <Textarea id={id} $errorMessage={errorMessage} {...registerObj} {...x} />
            {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </Group>
    );
}

export default TextareaGroup;
