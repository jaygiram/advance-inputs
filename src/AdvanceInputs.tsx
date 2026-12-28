import { KeyboardEvent, ReactElement, useRef, useState } from "react";
import { ValueStatus } from "mendix";
import { AdvanceInputsContainerProps } from "../typings/AdvanceInputsProps";
import { BuiltInIcon } from "./components/BuiltInIcon";
import { HelperText } from "./components/HelperText";
import { IconButton } from "./components/IconButton";
import { Input } from "./components/Input";
import { Prefix } from "./components/Prefix";
import { Suffix } from "./components/Suffix";
import { useActionHandler } from "./hooks/useActionHandler";
import { usePasswordVisibility } from "./hooks/usePasswordVisibility";

import "./ui/AdvanceInputs.css";

const TEXT_KEYS = [
    "requiredValidationMessage",
    "minLengthValidationMessage",
    "regexValidationMessage",
    "customValidationMessage",
    "maxLengthValidationMessage",
    "numericValidationMessage",
    "decimalValidationMessage",
    "alphabetValidationMessage",
    "clearInputLabel",
    "showPasswordLabel",
    "hidePasswordLabel",
    "copyTextLabel",
    "textCopiedLabel",
    "prefixActionLabel",
    "suffixActionLabel",
    "decreaseValueLabel",
    "increaseValueLabel",
    "invalidPatternMessage",
    "placeholder",
    "suggestions",
    "helperText",
    "inputTooltip",
    "inputAriaLabel",
    "prefixText",
    "prefixTooltip",
    "prefixAriaLabel",
    "suffixText",
    "suffixTooltip",
    "suffixAriaLabel",
    "characterCounterFormat"
] as const;

type TextKey = (typeof TEXT_KEYS)[number];
type ViewProps = Omit<AdvanceInputsContainerProps, TextKey> & Record<TextKey, string>;

export function AdvanceInputs(props: AdvanceInputsContainerProps): ReactElement | null {
    const texts = Object.fromEntries(TEXT_KEYS.map(key => [key, props[key]?.value ?? ""])) as Record<TextKey, string>;

    return <AdvanceInputsView {...props} {...texts} />;
}

function AdvanceInputsView({
    id: inputId,
    decreaseValueLabel,
    increaseValueLabel,
    invalidPatternMessage,
    valueAttribute,
    placeholder,
    tabIndex,

    inputAriaLabel,
    required,
    requiredValidationMessage,

    showHelperText,
    helperText,
    reserveMessageSpace,

    inputType,
    showAsPassword,
    dynamicInputTooltip,
    autocomplete,
    inputMode,
    suggestions,
    textTransformation,
    inputMask,
    customMask,
    validationType,
    numericValidationMessage,
    decimalValidationMessage,
    alphabetValidationMessage,
    customValidationExpression,
    customValidationMessage,
    enableMinLength,
    minLength,
    minLengthValidationMessage,
    regexPattern,
    regexValidationMessage,
    validationTiming,
    maxLengthValidationMessage,
    enableMaxLength,
    maxLength,
    showCharacterCounter,
    spellCheck,
    autoFocus,
    showNumberStepper,
    numberStep,
    numberMin,
    numberMax,

    onChangeAction,
    onEnterAction,
    onLeaveAction,
    onEnterKeyPressAction,
    applyChangesBehavior,
    editable,
    editableCondition,
    readOnlyStyle,
    visible,
    visibleCondition,

    showPrefix,
    prefixContentType,
    prefixIcon,
    prefixText,
    dynamicPrefixText,
    prefixShowAsButton,
    prefixButtonBackgroundColor,
    prefixButtonIconColor,
    prefixInteractive,
    prefixAction,
    prefixTooltip,
    prefixAriaLabel,

    showSuffix,
    suffixContentType,
    suffixIcon,
    suffixText,
    dynamicSuffixText,
    suffixShowAsButton,
    suffixButtonBackgroundColor,
    suffixButtonIconColor,
    suffixInteraction,
    suffixAction,
    suffixTooltip,
    suffixAriaLabel,
    inputTooltip,
    clearInputLabel,
    showPasswordLabel,
    hidePasswordLabel,
    copyTextLabel,
    textCopiedLabel,
    prefixActionLabel,
    suffixActionLabel,
    characterCounterFormat
}: ViewProps): ReactElement | null {
    const validationId = `${inputId}-validation`;
    const helperTextId = `${inputId}-helper`;

    const [hasValidationStarted, setHasValidationStarted] = useState(false);
    const [hasCopiedText, setHasCopiedText] = useState(false);
    const hasChangedSinceFocus = useRef(false);
    const value = valueAttribute.value ?? "";
    const resolvedMaxLength = enableMaxLength && typeof maxLength === "number" && maxLength > 0 ? maxLength : undefined;
    const applyTextTransformation = (inputValue: string): string => {
        if (textTransformation === "uppercase") {
            return inputValue.toUpperCase();
        }
        if (textTransformation === "lowercase") {
            return inputValue.toLowerCase();
        }
        if (textTransformation === "trim") {
            return inputValue.trim();
        }
        if (textTransformation === "titleCase") {
            return inputValue.toLowerCase().replace(/\b\p{L}/gu, letter => letter.toUpperCase());
        }
        return inputValue;
    };
    const applyInputMask = (inputValue: string): string => {
        const pattern =
            inputMask === "phone"
                ? "(000) 000-0000"
                : inputMask === "card"
                ? "0000 0000 0000 0000"
                : inputMask === "date"
                ? "00/00/0000"
                : inputMask === "custom"
                ? customMask
                : "";
        if (!pattern) {
            return inputValue;
        }
        let patternIndex = 0;
        let result = "";
        for (const character of inputValue) {
            while (patternIndex < pattern.length) {
                const maskCharacter = pattern[patternIndex++];
                if (maskCharacter === "0" && /\d/.test(character)) {
                    result += character;
                    break;
                }
                if (maskCharacter === "A" && /\p{L}/u.test(character)) {
                    result += character.toUpperCase();
                    break;
                }
                if (!["0", "A"].includes(maskCharacter)) {
                    result += maskCharacter;
                    continue;
                }
                return applyTextTransformation(result);
            }
        }
        return applyTextTransformation(result);
    };
    const isConditionalEditabilityAvailable =
        editableCondition?.status === ValueStatus.Available && editableCondition.value === true;
    const isReadOnly =
        valueAttribute.readOnly ||
        editable === "never" ||
        (editable === "conditional" && !isConditionalEditabilityAvailable);
    const isVisible =
        visible === "default" ||
        (visibleCondition?.status === ValueStatus.Available && visibleCondition.value === true);
    const dynamicTooltip =
        dynamicInputTooltip?.status === ValueStatus.Available && typeof dynamicInputTooltip.value === "string"
            ? dynamicInputTooltip.value.trim()
            : "";
    const inputTitle = dynamicTooltip || inputTooltip?.trim() || undefined;
    const mendixValidationMessage = valueAttribute.validation;

    const shouldShowCharacterCounter = showCharacterCounter && resolvedMaxLength !== undefined;

    const characterCount = value.length;

    const characterCounterClassName = [
        "advance-inputs__character-counter",
        "text-muted",
        resolvedMaxLength !== undefined && characterCount > resolvedMaxLength ? "text-danger" : undefined
    ]
        .filter(Boolean)
        .join(" ");

    const getWidgetValidationMessage = (inputValue: string): string | undefined => {
        if (required && inputValue.trim().length === 0) {
            return requiredValidationMessage?.trim() || "This field is required.";
        }

        if (enableMinLength && inputValue.length > 0 && inputValue.length < minLength) {
            return minLengthValidationMessage?.trim() || `Minimum ${minLength} characters are required.`;
        }

        if (regexPattern?.trim() && inputValue.length > 0) {
            try {
                if (!new RegExp(regexPattern).test(inputValue)) {
                    return regexValidationMessage?.trim() || "Please enter a valid value.";
                }
            } catch {
                return invalidPatternMessage.trim() || "The configured regular expression is invalid.";
            }
        }

        if (
            validationType === "custom" &&
            customValidationExpression?.status === ValueStatus.Available &&
            customValidationExpression.value === false
        ) {
            return customValidationMessage?.trim() || "Please enter a valid value.";
        }

        if (resolvedMaxLength !== undefined && inputValue.length > resolvedMaxLength) {
            return maxLengthValidationMessage?.trim() || `Maximum ${resolvedMaxLength} characters are allowed.`;
        }

        if (validationType === "numeric" && inputValue.length > 0 && !/^\d+$/.test(inputValue)) {
            return numericValidationMessage?.trim() || "Please enter numbers only.";
        }

        if (validationType === "decimal" && inputValue.length > 0 && !/^\d+(\.\d+)?$/.test(inputValue)) {
            return decimalValidationMessage?.trim() || "Please enter a valid decimal number.";
        }

        if (validationType === "alphabet" && inputValue.length > 0 && !/^[\p{L} ]+$/u.test(inputValue)) {
            return alphabetValidationMessage?.trim() || "Please enter letters only.";
        }

        return undefined;
    };
    const currentWidgetValidationMessage = getWidgetValidationMessage(value);

    const widgetValidationMessage =
        validationTiming === "whileTyping" || hasValidationStarted ? currentWidgetValidationMessage : undefined;
    const validationMessage = mendixValidationMessage?.trim() || widgetValidationMessage;

    const hasValidationMessage = Boolean(validationMessage?.trim());
    const hasValue = value.length > 0;
    const suggestionValues = (suggestions || "")
        .split(",")
        .map(suggestion => suggestion.trim())
        .filter(Boolean);
    const suggestionListId = `${inputId}-suggestions`;
    const resolvedNumberStep =
        typeof numberStep === "number" ? numberStep : numberStep ? Number(numberStep.toString()) : 1;
    const resolvedNumberMin =
        typeof numberMin === "number" ? numberMin : numberMin ? Number(numberMin.toString()) : undefined;
    const resolvedNumberMax =
        typeof numberMax === "number" ? numberMax : numberMax ? Number(numberMax.toString()) : undefined;

    const { isPasswordVisible, togglePasswordVisibility, resetPasswordVisibility } = usePasswordVisibility();

    const prefixActionHandler = useActionHandler({
        action: prefixAction,
        disabled: isReadOnly
    });

    const onChangeActionHandler = useActionHandler({
        action: onChangeAction,
        disabled: isReadOnly
    });

    const onEnterActionHandler = useActionHandler({
        action: onEnterAction,
        disabled: isReadOnly
    });

    const onLeaveActionHandler = useActionHandler({
        action: onLeaveAction,
        disabled: isReadOnly
    });

    const onEnterKeyPressActionHandler = useActionHandler({
        action: onEnterKeyPressAction,
        disabled: isReadOnly
    });

    const suffixActionHandler = useActionHandler({
        action: suffixAction,
        disabled: isReadOnly
    });

    const shouldShowHelperText = showHelperText && Boolean(helperText?.trim());

    const shouldReserveMessageSpace = reserveMessageSpace && !hasValidationMessage && !shouldShowHelperText;

    const effectiveInputType =
        suffixInteraction === "passwordToggle"
            ? isPasswordVisible
                ? "text"
                : "password"
            : showAsPassword
            ? "password"
            : inputType;

    const isTextReadOnly = isReadOnly && readOnlyStyle === "text";

    const showClearButton = suffixInteraction === "clear" && hasValue;

    const showPasswordToggle = suffixInteraction === "passwordToggle";

    const showCopyButton = suffixInteraction === "copyText";

    const showCustomSuffix = showSuffix && (suffixInteraction === "none" || suffixInteraction === "action");

    const isCustomSuffixInteractive = suffixInteraction === "action";

    const hasVisibleSuffix = showClearButton || showPasswordToggle || showCopyButton || showCustomSuffix;

    const hasAffix = showPrefix || hasVisibleSuffix || (showNumberStepper && inputType === "number" && !isReadOnly);

    const controlClassName = hasAffix ? "advance-inputs__control input-group" : "advance-inputs__control";

    const widgetClassName = ["advance-inputs", hasValidationMessage ? "has-error" : undefined]
        .filter(Boolean)
        .join(" ");

    const handleCopyText = async (): Promise<void> => {
        if (!hasValue) {
            return;
        }

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(value);
            } else {
                const temporaryTextArea = document.createElement("textarea");

                temporaryTextArea.value = value;
                temporaryTextArea.style.position = "fixed";
                temporaryTextArea.style.opacity = "0";
                temporaryTextArea.style.pointerEvents = "none";

                document.body.appendChild(temporaryTextArea);
                temporaryTextArea.focus();
                temporaryTextArea.select();

                document.execCommand("copy");
                document.body.removeChild(temporaryTextArea);
            }

            setHasCopiedText(true);

            window.setTimeout(() => {
                setHasCopiedText(false);
            }, 1500);
        } catch (error) {
            console.error("Advance Inputs: Unable to copy text.", error);
            setHasCopiedText(false);
        }
    };

    const describedByIds = [
        hasValidationMessage ? validationId : undefined,
        !hasValidationMessage && shouldShowHelperText ? helperTextId : undefined
    ].filter(Boolean);

    const describedById = describedByIds.length > 0 ? describedByIds.join(" ") : undefined;

    const passwordToggleLabel = isPasswordVisible
        ? hidePasswordLabel?.trim() || "Hide password"
        : showPasswordLabel?.trim() || "Show password";
    const resolvedInputAriaLabel = inputAriaLabel.trim() || undefined;

    const handleInputChange = (newValue: string): void => {
        if (isReadOnly) {
            return;
        }
        const transformedValue = applyTextTransformation(newValue);
        const nextValue = applyInputMask(transformedValue);
        valueAttribute.setValue(nextValue);
        hasChangedSinceFocus.current = true;

        if (applyChangesBehavior === "whileTyping") {
            onChangeActionHandler.execute();
        }
    };

    const handleInputFocus = (): void => {
        hasChangedSinceFocus.current = false;
        onEnterActionHandler.execute();
    };

    const handleInputBlur = (): void => {
        if (isReadOnly) {
            return;
        }

        setHasValidationStarted(true);
        onLeaveActionHandler.execute();

        if (hasChangedSinceFocus.current && applyChangesBehavior === "onLeave") {
            onChangeActionHandler.execute();
        }

        hasChangedSinceFocus.current = false;
    };

    const handleClear = (): void => {
        if (isReadOnly || !hasValue) {
            return;
        }

        valueAttribute.setValue("");
        hasChangedSinceFocus.current = true;

        if (applyChangesBehavior === "whileTyping") {
            onChangeActionHandler.execute();
        }

        setHasValidationStarted(true);
        resetPasswordVisibility();
    };

    const handleNumberStep = (direction: 1 | -1): void => {
        if (isReadOnly || inputType !== "number") {
            return;
        }
        const currentValue = Number(value);
        const baseValue = Number.isFinite(currentValue) ? currentValue : 0;
        const step = resolvedNumberStep > 0 ? resolvedNumberStep : 1;
        let nextValue = baseValue + direction * step;
        if (typeof resolvedNumberMin === "number") {
            nextValue = Math.max(resolvedNumberMin, nextValue);
        }
        if (typeof resolvedNumberMax === "number") {
            nextValue = Math.min(resolvedNumberMax, nextValue);
        }
        valueAttribute.setValue(String(nextValue));
        hasChangedSinceFocus.current = true;
    };

    const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
        if (event.key !== "Enter" || event.nativeEvent.isComposing) {
            return;
        }

        event.preventDefault();

        if (event.repeat) {
            return;
        }

        onEnterKeyPressActionHandler.execute();

        if (suffixInteraction === "action" && suffixActionHandler.canExecute) {
            suffixActionHandler.execute();
            return;
        }

        if (showClearButton && !isReadOnly && hasValue) {
            handleClear();
            return;
        }

        if (showPasswordToggle && !isReadOnly) {
            togglePasswordVisibility();
            return;
        }

        if (showCopyButton && hasValue) {
            handleCopyText();
            return;
        }

        const nextFocusableElement = getNextTabbableElement(event.currentTarget);

        if (nextFocusableElement) {
            nextFocusableElement.focus();
        } else {
            event.currentTarget.blur();
        }
    };

    if (!isVisible) {
        return null;
    }

    return (
        <div className={widgetClassName}>
            {isTextReadOnly ? (
                <div
                    className="form-control-static advance-inputs__readonly-text"
                    role="textbox"
                    aria-labelledby={resolvedInputAriaLabel ? undefined : `${inputId}-label`}
                    aria-readonly="true"
                    aria-invalid={hasValidationMessage || undefined}
                    aria-describedby={describedById}
                    aria-label={resolvedInputAriaLabel}
                >
                    {value}
                </div>
            ) : (
                <div className={controlClassName}>
                    <Prefix
                        show={showPrefix}
                        contentType={prefixContentType}
                        icon={prefixIcon?.value}
                        text={
                            dynamicPrefixText?.status === ValueStatus.Available
                                ? dynamicPrefixText.value?.trim() || ""
                                : prefixText
                        }
                        showAsButton={prefixShowAsButton}
                        buttonBackgroundColor={prefixButtonBackgroundColor}
                        buttonIconColor={prefixButtonIconColor}
                        interactive={prefixInteractive}
                        ariaLabel={prefixAriaLabel || prefixTooltip || prefixActionLabel?.trim() || "Prefix action"}
                        tooltip={prefixTooltip}
                        disabled={!prefixActionHandler.canExecute}
                        isExecuting={prefixActionHandler.isExecuting}
                        onClick={prefixActionHandler.execute}
                    />

                    <Input
                        id={inputId}
                        value={value}
                        placeholder={placeholder || ""}
                        title={inputTitle}
                        inputType={effectiveInputType}
                        autocomplete={autocomplete}
                        inputMode={inputMode}
                        spellCheck={spellCheck}
                        autoFocus={autoFocus}
                        maxLength={undefined}
                        suggestions={suggestionValues}
                        listId={suggestionListId}
                        min={resolvedNumberMin}
                        max={resolvedNumberMax}
                        step={resolvedNumberStep}
                        tabIndex={tabIndex}
                        readOnly={isReadOnly}
                        required={required}
                        ariaInvalid={hasValidationMessage}
                        ariaDescribedBy={describedById}
                        ariaLabel={resolvedInputAriaLabel}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        onKeyDown={handleInputKeyDown}
                    />

                    {showNumberStepper && inputType === "number" && !isReadOnly ? (
                        <>
                            <button
                                type="button"
                                className="btn btn-default advance-inputs__affix-button"
                                aria-label={decreaseValueLabel.trim() || "Decrease value"}
                                onClick={() => handleNumberStep(-1)}
                            >
                                −
                            </button>
                            <button
                                type="button"
                                className="btn btn-default advance-inputs__affix-button"
                                aria-label={increaseValueLabel.trim() || "Increase value"}
                                onClick={() => handleNumberStep(1)}
                            >
                                +
                            </button>
                        </>
                    ) : null}

                    {showClearButton ? (
                        <IconButton
                            position="suffix"
                            contentType="icon"
                            ariaLabel={clearInputLabel?.trim() || "Clear input"}
                            tooltip={clearInputLabel?.trim() || "Clear input"}
                            disabled={isReadOnly || !hasValue}
                            isExecuting={false}
                            onClick={handleClear}
                        >
                            <BuiltInIcon name="clear" className="advance-inputs__built-in-icon" />
                        </IconButton>
                    ) : null}

                    {showPasswordToggle ? (
                        <IconButton
                            position="suffix"
                            contentType="icon"
                            ariaLabel={passwordToggleLabel}
                            tooltip={passwordToggleLabel}
                            disabled={isReadOnly}
                            isExecuting={false}
                            onClick={togglePasswordVisibility}
                        >
                            <BuiltInIcon
                                name={isPasswordVisible ? "eyeOff" : "eye"}
                                className="advance-inputs__built-in-icon"
                            />
                        </IconButton>
                    ) : null}

                    {showCopyButton ? (
                        <IconButton
                            position="suffix"
                            contentType="icon"
                            ariaLabel={
                                hasCopiedText
                                    ? textCopiedLabel?.trim() || "Text copied"
                                    : copyTextLabel?.trim() || "Copy text"
                            }
                            tooltip={
                                hasCopiedText
                                    ? textCopiedLabel?.trim() || "Text copied"
                                    : copyTextLabel?.trim() || "Copy text"
                            }
                            disabled={!hasValue}
                            isExecuting={false}
                            onClick={() => {
                                handleCopyText();
                            }}
                        >
                            {hasCopiedText ? (
                                <svg
                                    className="advance-inputs__built-in-icon"
                                    viewBox="0 0 24 24"
                                    width="18"
                                    height="18"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                            ) : (
                                <svg
                                    className="advance-inputs__built-in-icon"
                                    viewBox="0 0 24 24"
                                    width="18"
                                    height="18"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <rect x="9" y="9" width="11" height="11" rx="2" />
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                </svg>
                            )}
                        </IconButton>
                    ) : null}

                    {showCustomSuffix ? (
                        <Suffix
                            show={showSuffix}
                            contentType={suffixContentType}
                            icon={suffixIcon?.value}
                            text={
                                dynamicSuffixText?.status === ValueStatus.Available
                                    ? dynamicSuffixText.value?.trim() || ""
                                    : suffixText
                            }
                            showAsButton={suffixShowAsButton}
                            buttonBackgroundColor={suffixButtonBackgroundColor}
                            buttonIconColor={suffixButtonIconColor}
                            interactive={isCustomSuffixInteractive}
                            ariaLabel={suffixAriaLabel || suffixTooltip || suffixActionLabel?.trim() || "Suffix action"}
                            tooltip={suffixTooltip}
                            disabled={!suffixActionHandler.canExecute}
                            isExecuting={suffixActionHandler.isExecuting}
                            onClick={suffixActionHandler.execute}
                        />
                    ) : null}
                </div>
            )}
            {suggestionValues.length > 0 ? (
                <datalist id={suggestionListId}>
                    {suggestionValues.map(suggestion => (
                        <option key={suggestion} value={suggestion} />
                    ))}
                </datalist>
            ) : null}
            <div className="advance-inputs__footer">
                <div className="advance-inputs__footer-left">
                    {hasValidationMessage ? (
                        <div id={validationId} className="alert alert-danger mx-validation-message" role="alert">
                            {validationMessage}
                        </div>
                    ) : !hasValidationMessage && shouldShowHelperText ? (
                        <HelperText show text={helperText} id={helperTextId} />
                    ) : shouldReserveMessageSpace ? (
                        <div className="advance-inputs__message-spacer" aria-hidden="true" />
                    ) : null}
                </div>

                {shouldShowCharacterCounter ? (
                    <div className={characterCounterClassName} aria-live="polite">
                        {(characterCounterFormat.trim() || "%count% / %max%")
                            .replace("%count%", String(characterCount))
                            .replace("%max%", String(resolvedMaxLength))}
                    </div>
                ) : null}
            </div>
        </div>
    );
}

function getNextTabbableElement(current: HTMLElement): HTMLElement | undefined {
    const elements = Array.from(
        document.querySelectorAll<HTMLElement>(
            "a[href], area[href], button, input:not([type='hidden']), select, textarea, iframe, object, embed, audio[controls], video[controls], summary, [contenteditable], [tabindex]"
        )
    ).filter(element => {
        if (element !== current && element.tabIndex < 0) {
            return false;
        }

        if (element.matches(":disabled") || element.closest("[inert], [aria-hidden='true']")) {
            return false;
        }

        for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
            const style = window.getComputedStyle(ancestor);
            if (
                ancestor.hidden ||
                ancestor.inert ||
                style.display === "none" ||
                style.visibility === "hidden" ||
                style.visibility === "collapse"
            ) {
                return false;
            }
        }

        return element === current || element.getClientRects().length > 0;
    });

    elements.sort((left, right) => {
        const leftTabIndex = left.tabIndex > 0 ? left.tabIndex : 0;
        const rightTabIndex = right.tabIndex > 0 ? right.tabIndex : 0;

        if (leftTabIndex !== rightTabIndex) {
            return leftTabIndex - rightTabIndex;
        }

        if (left.compareDocumentPosition(right) === Node.DOCUMENT_POSITION_FOLLOWING) {
            return -1;
        }

        return 1;
    });

    const currentIndex = elements.indexOf(current);
    return currentIndex >= 0 ? elements[currentIndex + 1] : undefined;
}
