import React, { useState, createContext, useContext, useRef } from 'react';
import Snackbar, { type SnackbarOrigin } from '@mui/material/Snackbar';
import SnackbarContent from '@mui/material/SnackbarContent';
import { type AlertColor } from '@mui/material/Alert';
import { createSvgIcon } from '@mui/material';
import Slide from '@mui/material/Slide';
import Text from '@useweb/ui/Text';
import Box, { BoxProps } from '@useweb/ui/Box';
import IconButton from '@useweb/ui/IconButton';

type Return = {
  show: (props: ShowProps) => any;
  hide: () => any;
};

type ShowProps = ToastProps & {
  autoHideDuration?: number;
  disableAutoHide?: boolean;
  action?: any;
  anchorOrigin?: SnackbarOrigin;
  hideOnClick?: boolean;
};

export const SnackbarContext = createContext<Return>({
  show: () => null,
  hide: () => null,
});

const defaultSeverity = 'success';

function TransitionLeft(props) {
  return <Slide {...props} direction="left" />;
}

function Transitiondown(props) {
  return <Slide {...props} direction="down" />;
}

type SnackbarProviderProps = {
  children: any;
  sx?: BoxProps['sx'];
};

export const SnackbarProvider = (props: SnackbarProviderProps) => {
  const defaultAutoHideDuration = 4000 as any;
  const defaultAlertAnchorOrigin = {
    vertical: 'top',
    horizontal: 'center',
  } as any;

  const hideOnClickRef = useRef(true);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState<ToastProps['title']>('');
  const [message, setMessage] = useState<ToastProps['message']>('');
  const [ctas, setctas] = useState<ToastProps['ctas']>([]);
  const [hideSeverity, sethideSeverity] =
    useState<ToastProps['hideSeverity']>(false);
  const [autoHideDuration, setAutoHideDuration] = useState(
    defaultAutoHideDuration
  );
  const [severity, setSeverity] =
    useState<ToastProps['severity']>(defaultSeverity);
  const [slideInDirection, setslideInDirection] = useState('down');
  const [alertAnchorOrigin, setAlertAnchorOrigin] = useState<SnackbarOrigin>(
    defaultAlertAnchorOrigin
  );

  // TODO handle multiple snackbars
  const show = ({
    title = '',
    message = '',
    hideOnClick = true,
    ctas = [],
    autoHideDuration = defaultAutoHideDuration,
    severity = defaultSeverity,
    anchorOrigin = defaultAlertAnchorOrigin,
    disableAutoHide,
    hideSeverity,
  }: ShowProps) => {
    hideOnClickRef.current = hideOnClick;
    setTitle(title);
    setMessage(message);
    setctas(ctas);
    hideSeverity && sethideSeverity(hideSeverity);
    setSeverity(severity);
    setAutoHideDuration(autoHideDuration);
    // show snackbar top right on desktop, down center on mobile
    if (window.innerWidth > 900) {
      setAlertAnchorOrigin({
        vertical: 'top',
        horizontal: 'right',
      });
      setslideInDirection('left');
    } else {
      setAlertAnchorOrigin(anchorOrigin);
      setslideInDirection('down');
    }

    disableAutoHide && setAutoHideDuration(null);

    setOpen(true);
  };

  const hide = () => {
    setOpen(false);
  };

  const onClick = () => {
    if (hideOnClickRef.current) {
      hide();
    }
  };

  return (
    <SnackbarContext.Provider
      value={{
        show,
        hide,
      }}
    >
      {props.children}

      <Snackbar
        onClick={onClick}
        open={open}
        autoHideDuration={autoHideDuration}
        onClose={hide}
        TransitionComponent={
          slideInDirection === 'left' ? TransitionLeft : Transitiondown
        }
        anchorOrigin={alertAnchorOrigin}
        sx={{
          left: '20px',
          right: '20px',
          ...(props.sx || {}),
        }}
      >
        <SnackbarContent
          message={
            <Toast
              title={title}
              message={message}
              severity={severity}
              ctas={ctas}
              hideSeverity={hideSeverity}
            />
          }
          sx={{
            p: 0,
            m: 0,
            boxShadow: 'none',
            width: '100%',
            background: 'transparent',

            '& .MuiSnackbarContent-message': {
              width: '100%',
              padding: '0',
              background: 'transparent',
            },
          }}
        />
      </Snackbar>
    </SnackbarContext.Provider>
  );
};

const useSnackbar = () => useContext<Return>(SnackbarContext);

export default useSnackbar;

// Components
type ToastProps = {
  title?: string;
  message?: string;
  hideCloseButton?: boolean;
  ctas?: {
    component: any;
  }[];
  severity?: AlertColor;
  hideSeverity?: boolean;
};

export const Toast = (props: ToastProps) => {
  const { severity = defaultSeverity } = props;
  const isSimple =
    Boolean(props.title) &&
    !Boolean(props.message) &&
    !props.ctas?.length &&
    !props.hideSeverity;

  return (
    <Box
      data-id="Toast"
      className="Toast"
      sx={{
        display: 'grid',
        gridAutoFlow: 'column',
        width: '100%',
        p: '13px 15px',
        gap: '10px',
        borderRadius: '6px',
        backgroundColor: 'white.main',
        border: '1px solid #E5E5E5',
        boxShadow: 'rgba(0, 0, 0, 0.1) 0px 4px 12px',
        gridTemplateColumns: !props.hideSeverity ? 'auto 1fr auto' : '1fr auto',

        ...(isSimple && {
          alignItems: 'center',
          gridTemplateColumns: 'auto 1fr auto',
        }),
      }}
    >
      {/* Icon */}
      {!props.hideSeverity && (
        <Box
          data-id="Toast_icon"
          sx={{
            width: '18px',
            height: '16px',
            overflow: 'hidden',
            ...(!isSimple && {
              transform: 'translateY(3px)',
            }),
          }}
        >
          {severity === 'success' && <SuccessIcon />}
          {severity === 'error' && <ErrorIcon />}
          {severity === 'info' && <InfoIcon />}
          {severity === 'warning' && <WarningIcon />}
        </Box>
      )}
      {/* Content */}
      <Box data-id="Toast_content" sx={{}}>
        {/* Title */}
        {Boolean(props.title) && (
          <Text
            text={props.title}
            className="Toast_title"
            tag="p"
            sx={{
              color: 'black.main',
              fontSize: '14px',
              fontWeight: '500',
              mb: !isSimple ? '3px' : '0',
            }}
          />
        )}
        {/* Message */}
        {Boolean(props.message) && (
          <Text
            text={props.message}
            className="Toast_message"
            tag="p"
            sx={{
              color: 'gray.dark',
              fontSize: '14px',
              fontWeight: '400',
            }}
          />
        )}
        {/* CTAs */}
        {props.ctas && props.ctas.length > 0 && (
          <Box
            data-id="Toast_ctas"
            component={'ul'}
            sx={{
              display: 'flex',
              mt: 2,
              mb: 0,
              listStyle: 'none',
              p: 0,
              gap: '12px',
            }}
          >
            {props.ctas.map((cta, index) => {
              return (
                <Box data-id="Toast_cta" component={'li'} key={index} sx={{}}>
                  {cta.component}
                </Box>
              );
            })}
          </Box>
        )}
      </Box>

      {/* Close Button */}
      {!props.hideCloseButton && (
        <IconButton
          name="Toast_closeButton"
          data-id="Toast_closeButton"
          sx={{
            ml: 'auto',
            color: '#B2B7C1',
            width: '24px',
            height: '24px',
          }}
        >
          <IconxSmall
            sx={{
              fontSize: '16px',
            }}
          />
        </IconButton>
      )}
    </Box>
  );
};

// Icons
const IconxSmall = createSvgIcon(
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
  >
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path>
    <path d="M0 0h24v24H0z" fill="none"></path>
  </svg>,
  'Xsmall'
);

const SuccessIcon = createSvgIcon(
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.5123 5.71846C11.5695 5.77561 11.6149 5.84348 11.6459 5.91819C11.6769 5.9929 11.6928 6.07297 11.6928 6.15384C11.6928 6.23472 11.6769 6.31479 11.6459 6.3895C11.6149 6.46421 11.5695 6.53208 11.5123 6.58923L7.20462 10.8969C7.14746 10.9541 7.07959 10.9995 7.00489 11.0305C6.93018 11.0615 6.8501 11.0774 6.76923 11.0774C6.68836 11.0774 6.60828 11.0615 6.53358 11.0305C6.45887 10.9995 6.391 10.9541 6.33385 10.8969L4.48769 9.05077C4.37222 8.9353 4.30735 8.77868 4.30735 8.61538C4.30735 8.45208 4.37222 8.29547 4.48769 8.18C4.60317 8.06453 4.75978 7.99966 4.92308 7.99966C5.08638 7.99966 5.24299 8.06453 5.35846 8.18L6.76923 9.59154L10.6415 5.71846C10.6987 5.66124 10.7666 5.61585 10.8413 5.58488C10.916 5.55392 10.9961 5.53798 11.0769 5.53798C11.1578 5.53798 11.2379 5.55392 11.3126 5.58488C11.3873 5.61585 11.4552 5.66124 11.5123 5.71846ZM16 8C16 9.58225 15.5308 11.129 14.6518 12.4446C13.7727 13.7602 12.5233 14.7855 11.0615 15.391C9.59966 15.9965 7.99113 16.155 6.43928 15.8463C4.88743 15.5376 3.46197 14.7757 2.34315 13.6569C1.22433 12.538 0.462403 11.1126 0.153721 9.56072C-0.15496 8.00887 0.00346628 6.40034 0.608967 4.93853C1.21447 3.47672 2.23985 2.22729 3.55544 1.34824C4.87103 0.469192 6.41775 0 8 0C10.121 0.00223986 12.1546 0.845814 13.6544 2.34562C15.1542 3.84542 15.9978 5.87895 16 8ZM14.7692 8C14.7692 6.66117 14.3722 5.35241 13.6284 4.23922C12.8846 3.12602 11.8274 2.25839 10.5905 1.74605C9.35356 1.2337 7.99249 1.09965 6.67939 1.36084C5.36629 1.62203 4.16013 2.26674 3.21343 3.21343C2.26674 4.16012 1.62203 5.36629 1.36084 6.67939C1.09965 7.99249 1.2337 9.35356 1.74605 10.5905C2.2584 11.8274 3.12603 12.8846 4.23922 13.6284C5.35241 14.3722 6.66117 14.7692 8 14.7692C9.79469 14.7672 11.5153 14.0534 12.7843 12.7843C14.0534 11.5153 14.7672 9.79468 14.7692 8Z"
      fill="#50DF84"
    />
  </svg>,
  'SuccessIcon'
);

const ErrorIcon = createSvgIcon(
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8 0C6.41775 0 4.87103 0.469192 3.55544 1.34824C2.23985 2.22729 1.21447 3.47672 0.608967 4.93853C0.00346628 6.40034 -0.15496 8.00887 0.153721 9.56072C0.462403 11.1126 1.22433 12.538 2.34315 13.6569C3.46197 14.7757 4.88743 15.5376 6.43928 15.8463C7.99113 16.155 9.59966 15.9965 11.0615 15.391C12.5233 14.7855 13.7727 13.7602 14.6518 12.4446C15.5308 11.129 16 9.58225 16 8C15.9978 5.87895 15.1542 3.84542 13.6544 2.34562C12.1546 0.845814 10.121 0.00223986 8 0ZM8 14.7692C6.66117 14.7692 5.35241 14.3722 4.23922 13.6284C3.12603 12.8846 2.2584 11.8274 1.74605 10.5905C1.2337 9.35356 1.09965 7.99249 1.36084 6.67939C1.62203 5.36629 2.26674 4.16012 3.21343 3.21343C4.16013 2.26674 5.36629 1.62203 6.67939 1.36084C7.99249 1.09965 9.35356 1.2337 10.5905 1.74605C11.8274 2.25839 12.8846 3.12602 13.6284 4.23922C14.3722 5.35241 14.7692 6.66117 14.7692 8C14.7672 9.79468 14.0534 11.5153 12.7843 12.7843C11.5153 14.0534 9.79469 14.7672 8 14.7692ZM7.38462 8.61538V4.30769C7.38462 4.14448 7.44945 3.98796 7.56486 3.87255C7.68027 3.75714 7.83679 3.69231 8 3.69231C8.16321 3.69231 8.31974 3.75714 8.43514 3.87255C8.55055 3.98796 8.61539 4.14448 8.61539 4.30769V8.61538C8.61539 8.77859 8.55055 8.93512 8.43514 9.05053C8.31974 9.16593 8.16321 9.23077 8 9.23077C7.83679 9.23077 7.68027 9.16593 7.56486 9.05053C7.44945 8.93512 7.38462 8.77859 7.38462 8.61538ZM8.92308 11.3846C8.92308 11.5672 8.86894 11.7456 8.76751 11.8974C8.66608 12.0492 8.52192 12.1676 8.35325 12.2374C8.18458 12.3073 7.99898 12.3256 7.81992 12.29C7.64086 12.2543 7.47638 12.1664 7.34729 12.0373C7.21819 11.9082 7.13028 11.7438 7.09466 11.5647C7.05904 11.3856 7.07732 11.2 7.14719 11.0314C7.21706 10.8627 7.33537 10.7185 7.48717 10.6171C7.63897 10.5157 7.81743 10.4615 8 10.4615C8.24482 10.4615 8.4796 10.5588 8.65271 10.7319C8.82583 10.905 8.92308 11.1398 8.92308 11.3846Z"
      fill="#DF5050"
    />
  </svg>,
  'ErrorIcon'
);

const InfoIcon = createSvgIcon(
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8 0C6.41775 0 4.87103 0.469192 3.55544 1.34824C2.23985 2.22729 1.21447 3.47672 0.608967 4.93853C0.00346628 6.40034 -0.15496 8.00887 0.153721 9.56072C0.462403 11.1126 1.22433 12.538 2.34315 13.6569C3.46197 14.7757 4.88743 15.5376 6.43928 15.8463C7.99113 16.155 9.59966 15.9965 11.0615 15.391C12.5233 14.7855 13.7727 13.7602 14.6518 12.4446C15.5308 11.129 16 9.58225 16 8C15.9978 5.87895 15.1542 3.84542 13.6544 2.34562C12.1546 0.845814 10.121 0.00223986 8 0ZM8 14.7692C6.66117 14.7692 5.35241 14.3722 4.23922 13.6284C3.12603 12.8846 2.2584 11.8274 1.74605 10.5905C1.2337 9.35356 1.09965 7.99249 1.36084 6.67939C1.62203 5.36629 2.26674 4.16012 3.21343 3.21343C4.16013 2.26674 5.36629 1.62203 6.67939 1.36084C7.99249 1.09965 9.35356 1.2337 10.5905 1.74605C11.8274 2.25839 12.8846 3.12602 13.6284 4.23922C14.3722 5.35241 14.7692 6.66117 14.7692 8C14.7672 9.79468 14.0534 11.5153 12.7843 12.7843C11.5153 14.0534 9.79469 14.7672 8 14.7692ZM9.23077 11.6923C9.23077 11.8555 9.16594 12.012 9.05053 12.1274C8.93512 12.2429 8.7786 12.3077 8.61539 12.3077C8.28897 12.3077 7.97592 12.178 7.7451 11.9472C7.51429 11.7164 7.38462 11.4033 7.38462 11.0769V8C7.22141 8 7.06488 7.93516 6.94947 7.81976C6.83407 7.70435 6.76923 7.54782 6.76923 7.38461C6.76923 7.2214 6.83407 7.06488 6.94947 6.94947C7.06488 6.83406 7.22141 6.76923 7.38462 6.76923C7.71104 6.76923 8.02409 6.8989 8.2549 7.12971C8.48572 7.36053 8.61539 7.67358 8.61539 8V11.0769C8.7786 11.0769 8.93512 11.1418 9.05053 11.2572C9.16594 11.3726 9.23077 11.5291 9.23077 11.6923ZM6.76923 4.61538C6.76923 4.43282 6.82337 4.25435 6.9248 4.10255C7.02623 3.95075 7.17039 3.83244 7.33906 3.76257C7.50773 3.69271 7.69333 3.67443 7.87239 3.71004C8.05145 3.74566 8.21593 3.83357 8.34502 3.96267C8.47412 4.09176 8.56203 4.25624 8.59765 4.4353C8.63327 4.61436 8.61499 4.79996 8.54512 4.96863C8.47525 5.1373 8.35694 5.28146 8.20514 5.38289C8.05334 5.48432 7.87488 5.53846 7.69231 5.53846C7.44749 5.53846 7.21271 5.44121 7.0396 5.2681C6.86648 5.09499 6.76923 4.8602 6.76923 4.61538Z"
      fill="#50A3DF"
    />
  </svg>,
  'InfoIcon'
);

const WarningIcon = createSvgIcon(
  <svg
    width="18"
    height="16"
    viewBox="0 0 18 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.6647 13.1271L10.6688 0.977643C10.4939 0.679986 10.2444 0.433184 9.94477 0.261698C9.64517 0.0902134 9.30597 0 8.96077 0C8.61557 0 8.27637 0.0902134 7.97677 0.261698C7.67718 0.433184 7.42761 0.679986 7.25279 0.977643L0.256856 13.1271C0.0886461 13.415 0 13.7425 0 14.0759C0 14.4094 0.0886461 14.7368 0.256856 15.0247C0.429438 15.3242 0.678588 15.5723 0.978738 15.7437C1.27889 15.9151 1.61923 16.0035 1.96484 15.9999H15.9567C16.302 16.0032 16.6421 15.9146 16.9419 15.7433C17.2417 15.5719 17.4906 15.3239 17.6631 15.0247C17.8315 14.7369 17.9205 14.4096 17.9207 14.0761C17.921 13.7427 17.8327 13.4152 17.6647 13.1271ZM16.5551 14.3839C16.4941 14.4879 16.4065 14.5739 16.3014 14.6329C16.1962 14.692 16.0773 14.722 15.9567 14.7199H1.96484C1.84426 14.722 1.7253 14.692 1.62015 14.6329C1.51499 14.5739 1.42743 14.4879 1.36644 14.3839C1.3112 14.2904 1.28206 14.1837 1.28206 14.0751C1.28206 13.9665 1.3112 13.8598 1.36644 13.7663L8.36238 1.61684C8.4246 1.5133 8.51255 1.42762 8.61769 1.36814C8.72283 1.30866 8.84157 1.2774 8.96237 1.2774C9.08317 1.2774 9.20191 1.30866 9.30705 1.36814C9.41219 1.42762 9.50014 1.5133 9.56236 1.61684L16.5583 13.7663C16.6131 13.8601 16.6416 13.9669 16.6411 14.0756C16.6405 14.1842 16.6108 14.2907 16.5551 14.3839ZM8.32078 9.59996V6.39999C8.32078 6.23025 8.3882 6.06747 8.50823 5.94745C8.62825 5.82742 8.79103 5.76 8.96077 5.76C9.13051 5.76 9.29329 5.82742 9.41331 5.94745C9.53334 6.06747 9.60076 6.23025 9.60076 6.39999V9.59996C9.60076 9.7697 9.53334 9.93248 9.41331 10.0525C9.29329 10.1725 9.13051 10.24 8.96077 10.24C8.79103 10.24 8.62825 10.1725 8.50823 10.0525C8.3882 9.93248 8.32078 9.7697 8.32078 9.59996ZM9.92076 12.4799C9.92076 12.6698 9.86446 12.8554 9.75897 13.0133C9.65349 13.1711 9.50356 13.2942 9.32814 13.3668C9.15273 13.4395 8.95971 13.4585 8.77349 13.4215C8.58727 13.3844 8.41621 13.293 8.28195 13.1587C8.1477 13.0245 8.05627 12.8534 8.01923 12.6672C7.98218 12.481 8.0012 12.288 8.07385 12.1126C8.14651 11.9371 8.26956 11.7872 8.42743 11.6817C8.5853 11.5762 8.7709 11.5199 8.96077 11.5199C9.21538 11.5199 9.45955 11.6211 9.63959 11.8011C9.81962 11.9811 9.92076 12.2253 9.92076 12.4799Z"
      fill="#DFC850"
    />
  </svg>,
  'WarningIcon'
);
