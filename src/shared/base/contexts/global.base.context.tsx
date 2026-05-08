import { environmentDev } from "@assets/environments/environment";
import {
  DEFAULT_BUTTON_STATE_COLOR,
  FORM_COLOR,
  FORM_DIMENSION,
  ICON_BUTTON_DIMENSION,
  LINK_BUTTON_STATE_COLOR,
  OUTLINED_BUTTON_STATE_COLOR,
  PRIMARY_BUTTON_STATE_COLOR,
  TEXT_BUTTON_DIMENSION,
  TEXT_BUTTON_STATE_COLOR,
} from "@shared/base/enum-constant/system-ui.base.ts";
import {
  ApiContextCore,
  ButtonColorContextCore,
  ButtonDimensionContextCore,
  EnvironmentContextCore,
  ErrorMessageHandlerContextCore,
  FormColorContextCore,
  FormDimensionContextCore,
  ToastContextCore,
} from "@shared/core/contexts/global-context.core";
import { LoadingContextCore } from "@shared/core/contexts/loading-context.core";
import { ConfigProvider } from "antd";
import React from "react";
import { ApiServiceBase } from "../apis/api-service.base";
import { AuthProvider } from "./auth.context";
import { useToastBase } from "../services/ToastBase";

const buttonColor = {
  primary: PRIMARY_BUTTON_STATE_COLOR,
  default: DEFAULT_BUTTON_STATE_COLOR,
  outlined: OUTLINED_BUTTON_STATE_COLOR,
  text: TEXT_BUTTON_STATE_COLOR,
  link: LINK_BUTTON_STATE_COLOR,
};

const buttonDimension = {
  text: TEXT_BUTTON_DIMENSION,
  icon: ICON_BUTTON_DIMENSION,
};

const formColor = FORM_COLOR;
const formDimension = FORM_DIMENSION;

export function SharedProvider({ children }: { children: React.ReactNode }) {
  const toastBase = useToastBase();
  const apiService = React.useMemo(() => new ApiServiceBase(toastBase), []);
  const environment = environmentDev;
  const errorMessageHandler = null;
  const [isLoading, setIsLoading] = React.useState(false);

  return (
    <ConfigProvider
      theme={{
        token: {
          fontSize: 16,
        },
      }}
    >
      <LoadingContextCore.Provider value={{ isLoading, setIsLoading }}>
        <ButtonColorContextCore.Provider value={buttonColor}>
          <ButtonDimensionContextCore.Provider value={buttonDimension}>
            <FormColorContextCore.Provider value={formColor}>
              <FormDimensionContextCore.Provider value={formDimension}>
                <EnvironmentContextCore.Provider value={environment}>
                  <ApiContextCore.Provider value={apiService}>
                    <ToastContextCore.Provider value={toastBase}>
                      <ErrorMessageHandlerContextCore.Provider value={errorMessageHandler}>
                        {toastBase.contextHolder}
                        <AuthProvider>
                          {children}
                        </AuthProvider>
                      </ErrorMessageHandlerContextCore.Provider>
                    </ToastContextCore.Provider>
                  </ApiContextCore.Provider>
                </EnvironmentContextCore.Provider>
              </FormDimensionContextCore.Provider>
            </FormColorContextCore.Provider>
          </ButtonDimensionContextCore.Provider>
        </ButtonColorContextCore.Provider>
      </LoadingContextCore.Provider>
    </ConfigProvider>
  );
}

export default SharedProvider;
