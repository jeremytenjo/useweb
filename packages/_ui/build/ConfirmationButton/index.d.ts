import React from 'react';
import { type ButtonProps } from '@useweb/ui/Button';
import { type DialogProps } from '@useweb/ui/Dialog';
import { type UseAsyncProps } from '@useweb/use-async';
export type ConfirmationButtonProps<FetcherReturn = any, FnpayloadSchema = any, ErrorCauseSchema = any> = {
    triggerButtonProps: Omit<ButtonProps, 'children'> & {
        label?: string | React.ReactNode;
        'data-id'?: string;
        customComponent?: any;
    };
    dialogProps: Omit<DialogProps, 'open' | 'onClose' | 'children'> & {
        title: string;
        children?: any;
        'data-id'?: string;
    };
    fn: Omit<UseAsyncProps<FnpayloadSchema, FetcherReturn>, 'onResult'>;
    acceptButtonProps: Partial<ButtonProps> & {
        acceptText: string;
        'data-id'?: string;
        onClickCondition?: () => {
            preventExec?: boolean;
        } | undefined;
    };
    errorMessage?: string;
    onAccept?: (props: {
        result: FetcherReturn;
    }) => void;
    onCancel?: () => void;
    cancelButtonProps?: Partial<ButtonProps> & {
        cancelText?: string;
        'data-id'?: string;
    };
    customErrorComponent?: React.ComponentType<{
        error: Error | string;
        message: string | Error;
        errorCause: ErrorCauseSchema;
    }>;
};
/**
 *
 * @example
 *  <ConfirmationButton
      fn={{
        fn: removeJob,
      }}
      acceptButtonProps={{
        acceptText: 'Discard draft',
      }}
      triggerButtonProps={{
        name: 'discard draft',
        label: 'Discard draft',
        variant: 'text',
        sx: {
          width: 'fit-content',
          color: 'semantic.error.100',
          whiteSpace: 'nowrap',
        },
      }}
      dialogProps={{
        title: 'Discard draft',
      }}
    />
 */
export default function ConfirmationButton<FetcherReturn = any, FnpayloadSchema = any, ErrorCauseSchema extends object = any>(defaultProps: ConfirmationButtonProps<FetcherReturn, FnpayloadSchema, ErrorCauseSchema>): JSX.Element;
