// @flow
'use client';
import { format } from "date-fns";
import { NextPage } from "next";
import * as React from "react";
type Props = {};
export const Rate: NextPage = () =>{
  const date = new Date();
  return (
    <div className="flex flex-col items-center">
      <span className="text-sm">Tasa BCV, ({format(date, "dd/MM/yyyy")})</span>
      <div className="flex items-center gap-2">
        <span className="text-2xl font-semibold">900 Bs.</span>
      </div>
    </div>
  );
};
