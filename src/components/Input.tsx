import { FocusEvent, forwardRef, KeyboardEvent, ReactElement } from "react";

export interface InputProps {
    id: string;
    value: string;
    placeholder?: string;
    title?: string;
    inputType: "text" | "password" | "email" | "tel" | "url" | "search" | "number" | "date";
    autocomplete: string;
    inputMode: "text" | "email" | "tel" | "url" | "numeric" | "decimal" | "search" | "none";
    spellCheck: boolean;
    autoFocus: boolean;
    maxLength?: number;
    suggestions?: string[];
    listId?: string;
    min?: number;
    max?: number;
    step?: number;
    tabIndex?: number;
    readOnly?: boolean;
    disabled?: boolean;
    required?: boolean;
    ariaLabel?: string;
    ariaInvalid?: boolean;
    ariaDescribedBy?: string;
    className?: string;
    onChange: (value: string) => void;
    onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
    onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            id,
            value,
            placeholder,
            title,
            inputType,
            autocomplete,
            inputMode,
            spellCheck,
            autoFocus,
            maxLength,
            suggestions,
            listId,
            min,
            max,
            step,
            tabIndex,
            readOnly,
            disabled,
            required,
            ariaLabel,
            ariaInvalid,
            ariaDescribedBy,
            className,
            onChange,
            onFocus,
            onBlur,
            onKeyDown
        },
        ref
    ): ReactElement => {
        const inputClassName = ["form-control", "advance-inputs__input", className].filter(Boolean).join(" ");

        return (
            <input
                ref={ref}
                id={id}
                type={inputType}
                value={value}
                placeholder={placeholder}
                title={title}
                autoComplete={autocomplete}
                inputMode={inputMode}
                spellCheck={spellCheck}
                autoFocus={autoFocus}
                maxLength={maxLength}
                list={suggestions && suggestions.length > 0 ? listId : undefined}
                min={min}
                max={max}
                step={step}
                tabIndex={tabIndex}
                readOnly={readOnly}
                disabled={disabled}
                required={required}
                aria-required={required ? true : undefined}
                aria-label={ariaLabel || undefined}
                aria-invalid={ariaInvalid ? true : undefined}
                aria-readonly={readOnly || undefined}
                aria-describedby={ariaDescribedBy || undefined}
                className={inputClassName}
                onChange={event => onChange(event.target.value)}
                onFocus={onFocus}
                onBlur={onBlur}
                onKeyDown={onKeyDown}
            />
        );
    }
);

Input.displayName = "Input";
