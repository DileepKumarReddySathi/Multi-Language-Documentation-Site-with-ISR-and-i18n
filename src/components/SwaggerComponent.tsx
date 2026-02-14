
"use client";

import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
import React from 'react';

// SwaggerComponent wrapper
export default function SwaggerComponent({ specUrl }: { specUrl: string }) {
    return <SwaggerUI url={specUrl} />;
}
