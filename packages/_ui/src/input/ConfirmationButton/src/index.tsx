import React, { useState } from 'react';
import Button, { type ButtonProps } from '@mui/material/Button';
import Dialog, { type DialogProps } from '@useweb/ui/Dialog';
import ErrorMessage from '@useweb/ui/ErrorMessage';
import Text from '@useweb/ui/Text';
import useAsync, { type UseAsyncProps } from '@useweb/use-async';

export type ConfirmationButtonProps = {
  triggerButtonProps: Omit<ButtonProps, 'children'> & {
    label: string;
  };
  dialogProps: Omit<DialogProps, 'open' | 'onClose' | 'children'> & {
    title: string;
    children?: any;
  };
  message?: string;
  messageSx?: ButtonProps['sx'];
  fn: UseAsyncProps;
  acceptButtonProps: Partial<ButtonProps> & {
    acceptText: string;
    loadingText: string;
  };
  errorMessage?: string;
  onAccept?: (result) => void;
  onCancel?: () => void;
  cancelButtonProps?: Partial<ButtonProps> & {
    cancelText?: string;
  };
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
        loadingText: 'Discarding draft...',
      }}
      triggerButtonProps={{
        name: 'discard draft',
        label: 'Discard draft',
        variant: 'text',
        sx: {
          width: 'fit-content',
          color: 'error.main',
          whiteSpace: 'nowrap',
        },
      }}
      dialogProps={{
        title: 'Discard draft',
      }}
    />
 */
export default function ConfirmationButton(props: ConfirmationButtonProps) {
  const [openDialog, setOpenDialog] = useState(false);
  const fn = useAsync({
    ...props.fn,
    onResult(result) {
      props.onAccept && props.onAccept(result);
      closeDialog();
    },
  });

  const openDialogTrigger = () => {
    setOpenDialog(true);
  };

  const closeDialog = () => {
    setOpenDialog(false);
  };
  const acceptButtonVariant = 'severe' as any;
  const triggerButtonVariant = 'severe' as any;
  const cancelButtonVariant = 'white' as any;
  const { acceptText, loadingText, ...acceptButtonProps } =
    props.acceptButtonProps || {};
  const { cancelText, ...cancelButtonProps } = props.cancelButtonProps || {};

  return (
    <>
      <Button
        variant={triggerButtonVariant}
        {...props.triggerButtonProps}
        onClick={openDialogTrigger}
      >
        {props.triggerButtonProps.label}
      </Button>

      <Dialog
        hideXIcon
        {...props.dialogProps}
        open={openDialog}
        onClose={closeDialog}
        ctas={
          <>
            <Button
              sx={{
                width: 'fit-content',
              }}
              name="cancel"
              variant={cancelButtonVariant}
              {...cancelButtonProps}
              onClick={() => {
                closeDialog();
                props.onCancel && props.onCancel();
              }}
            >
              {cancelText || 'Cancel'}
            </Button>

            <Button
              name="accept"
              variant={acceptButtonVariant}
              {...acceptButtonProps}
              sx={{
                width: 'fit-content',
                ...(props.acceptButtonProps?.sx || {}),
                pointerEvents: fn.loading ? 'none' : 'auto',
              }}
              onClick={() => {
                fn.exec();
              }}
            >
              {fn.loading ? loadingText : acceptText}
            </Button>
          </>
        }
      >
        {props.message ? (
          <Text
            text={props.message}
            tag="p"
            sx={{
              ...(props.messageSx || {
                fontSize: '14px',
                color: 'gray.dark',
              }),
            }}
          />
        ) : (
          props.dialogProps.children ||
          'Missing message or dialogProps.children'
        )}
        <ErrorMessage
          sx={{
            mt: 1,
          }}
          error={fn.error}
          message={props.errorMessage || fn.error}
        />
      </Dialog>
    </>
  );
}
