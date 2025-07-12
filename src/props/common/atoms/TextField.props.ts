import { ReactNode } from "react";

export default interface TextFieldProps {
  label?: string;
  placeholder: string;
  close?: ReactNode;
  isFitContent?: Boolean;
}
