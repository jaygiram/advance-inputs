/**
 * This file was generated from AdvanceInputs.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue, WebIcon } from "mendix";
import { Big } from "big.js";

export type InputTypeEnum = "text" | "password" | "email" | "tel" | "url" | "search" | "number" | "date";

export type AutocompleteEnum =
    | "off"
    | "on"
    | "name"
    | "givenName"
    | "familyName"
    | "email"
    | "username"
    | "currentPassword"
    | "newPassword"
    | "tel"
    | "organization";

export type InputModeEnum = "text" | "email" | "tel" | "url" | "numeric" | "decimal" | "search" | "none";

export type TextTransformationEnum = "none" | "uppercase" | "lowercase" | "trim" | "titleCase";

export type InputMaskEnum = "none" | "phone" | "card" | "date" | "custom";

export type EditableEnum = "default" | "never" | "conditional";

export type ReadOnlyStyleEnum = "basedOnDataView" | "control" | "text";

export type VisibleEnum = "default" | "conditional";

export type ValidationTimingEnum = "whileTyping" | "onLeave";

export type ValidationTypeEnum = "none" | "numeric" | "decimal" | "alphabet" | "custom";

export type PrefixContentTypeEnum = "icon" | "text";

export type SuffixInteractionEnum = "none" | "action" | "clear" | "passwordToggle" | "copyText";

export type SuffixContentTypeEnum = "icon" | "text";

export type ApplyChangesBehaviorEnum = "onLeave" | "whileTyping";

export interface AdvanceInputsContainerProps {
    name: string;
    tabIndex?: number;
    id: string;
    valueAttribute: EditableValue<string>;
    placeholder?: DynamicValue<string>;
    inputType: InputTypeEnum;
    dynamicInputTooltip?: DynamicValue<string>;
    autocomplete: AutocompleteEnum;
    inputMode: InputModeEnum;
    suggestions?: DynamicValue<string>;
    textTransformation: TextTransformationEnum;
    inputMask: InputMaskEnum;
    customMask: string;
    autoFocus: boolean;
    spellCheck: boolean;
    editable: EditableEnum;
    editableCondition?: DynamicValue<boolean>;
    readOnlyStyle: ReadOnlyStyleEnum;
    visible: VisibleEnum;
    visibleCondition?: DynamicValue<boolean>;
    required: boolean;
    requiredValidationMessage?: DynamicValue<string>;
    enableMinLength: boolean;
    minLength: number;
    minLengthValidationMessage?: DynamicValue<string>;
    regexPattern: string;
    regexValidationMessage?: DynamicValue<string>;
    validationTiming: ValidationTimingEnum;
    validationType: ValidationTypeEnum;
    numericValidationMessage?: DynamicValue<string>;
    decimalValidationMessage?: DynamicValue<string>;
    alphabetValidationMessage?: DynamicValue<string>;
    customValidationExpression?: DynamicValue<boolean>;
    customValidationMessage?: DynamicValue<string>;
    enableMaxLength: boolean;
    maxLength: number;
    maxLengthValidationMessage?: DynamicValue<string>;
    showHelperText: boolean;
    helperText?: DynamicValue<string>;
    reserveMessageSpace: boolean;
    inputTooltip?: DynamicValue<string>;
    inputAriaLabel?: DynamicValue<string>;
    clearInputLabel?: DynamicValue<string>;
    showPasswordLabel?: DynamicValue<string>;
    hidePasswordLabel?: DynamicValue<string>;
    copyTextLabel?: DynamicValue<string>;
    textCopiedLabel?: DynamicValue<string>;
    decreaseValueLabel?: DynamicValue<string>;
    increaseValueLabel?: DynamicValue<string>;
    invalidPatternMessage?: DynamicValue<string>;
    characterCounterFormat?: DynamicValue<string>;
    prefixActionLabel?: DynamicValue<string>;
    suffixActionLabel?: DynamicValue<string>;
    showAsPassword: boolean;
    showCharacterCounter: boolean;
    showNumberStepper: boolean;
    numberStep: Big;
    numberMin?: DynamicValue<Big>;
    numberMax?: DynamicValue<Big>;
    showPrefix: boolean;
    prefixContentType: PrefixContentTypeEnum;
    prefixIcon?: DynamicValue<WebIcon>;
    prefixText?: DynamicValue<string>;
    dynamicPrefixText?: DynamicValue<string>;
    prefixShowAsButton: boolean;
    prefixButtonBackgroundColor: string;
    prefixButtonIconColor: string;
    prefixInteractive: boolean;
    prefixAction?: ActionValue;
    prefixTooltip?: DynamicValue<string>;
    prefixAriaLabel?: DynamicValue<string>;
    suffixInteraction: SuffixInteractionEnum;
    suffixAction?: ActionValue;
    showSuffix: boolean;
    suffixContentType: SuffixContentTypeEnum;
    suffixIcon?: DynamicValue<WebIcon>;
    suffixText?: DynamicValue<string>;
    dynamicSuffixText?: DynamicValue<string>;
    suffixShowAsButton: boolean;
    suffixButtonBackgroundColor: string;
    suffixButtonIconColor: string;
    suffixTooltip?: DynamicValue<string>;
    suffixAriaLabel?: DynamicValue<string>;
    onChangeAction?: ActionValue;
    onEnterAction?: ActionValue;
    onLeaveAction?: ActionValue;
    onEnterKeyPressAction?: ActionValue;
    applyChangesBehavior: ApplyChangesBehaviorEnum;
}

export interface AdvanceInputsPreviewProps {
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    valueAttribute: string;
    placeholder: string;
    inputType: InputTypeEnum;
    dynamicInputTooltip: string;
    autocomplete: AutocompleteEnum;
    inputMode: InputModeEnum;
    suggestions: string;
    textTransformation: TextTransformationEnum;
    inputMask: InputMaskEnum;
    customMask: string;
    autoFocus: boolean;
    spellCheck: boolean;
    editable: EditableEnum;
    editableCondition: string;
    readOnlyStyle: ReadOnlyStyleEnum;
    visible: VisibleEnum;
    visibleCondition: string;
    required: boolean;
    requiredValidationMessage: string;
    enableMinLength: boolean;
    minLength: number | null;
    minLengthValidationMessage: string;
    regexPattern: string;
    regexValidationMessage: string;
    validationTiming: ValidationTimingEnum;
    validationType: ValidationTypeEnum;
    numericValidationMessage: string;
    decimalValidationMessage: string;
    alphabetValidationMessage: string;
    customValidationExpression: string;
    customValidationMessage: string;
    enableMaxLength: boolean;
    maxLength: number | null;
    maxLengthValidationMessage: string;
    showHelperText: boolean;
    helperText: string;
    reserveMessageSpace: boolean;
    inputTooltip: string;
    inputAriaLabel: string;
    clearInputLabel: string;
    showPasswordLabel: string;
    hidePasswordLabel: string;
    copyTextLabel: string;
    textCopiedLabel: string;
    decreaseValueLabel: string;
    increaseValueLabel: string;
    invalidPatternMessage: string;
    characterCounterFormat: string;
    prefixActionLabel: string;
    suffixActionLabel: string;
    showAsPassword: boolean;
    showCharacterCounter: boolean;
    showNumberStepper: boolean;
    numberStep: number | null;
    numberMin: string;
    numberMax: string;
    showPrefix: boolean;
    prefixContentType: PrefixContentTypeEnum;
    prefixIcon:
        | { type: "glyph"; iconClass: string }
        | { type: "image"; imageUrl: string; iconUrl: string }
        | { type: "icon"; iconClass: string }
        | undefined;
    prefixText: string;
    dynamicPrefixText: string;
    prefixShowAsButton: boolean;
    prefixButtonBackgroundColor: string;
    prefixButtonIconColor: string;
    prefixInteractive: boolean;
    prefixAction: {} | null;
    prefixTooltip: string;
    prefixAriaLabel: string;
    suffixInteraction: SuffixInteractionEnum;
    suffixAction: {} | null;
    showSuffix: boolean;
    suffixContentType: SuffixContentTypeEnum;
    suffixIcon:
        | { type: "glyph"; iconClass: string }
        | { type: "image"; imageUrl: string; iconUrl: string }
        | { type: "icon"; iconClass: string }
        | undefined;
    suffixText: string;
    dynamicSuffixText: string;
    suffixShowAsButton: boolean;
    suffixButtonBackgroundColor: string;
    suffixButtonIconColor: string;
    suffixTooltip: string;
    suffixAriaLabel: string;
    onChangeAction: {} | null;
    onEnterAction: {} | null;
    onLeaveAction: {} | null;
    onEnterKeyPressAction: {} | null;
    applyChangesBehavior: ApplyChangesBehaviorEnum;
}
