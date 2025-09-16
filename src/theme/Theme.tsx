import { makeStyles } from '@mui/styles'
import { Theme } from '@mui/material/styles'
//const theme = useTheme();

export const useStyles = makeStyles((theme: Theme) => {
    return {
        trccPluginAppOuter: {
            margin: '12px 0px',
        },
        trccMenuMain: {
            '& p:hover': {
                background: theme.hoverColor,
                borderRadius: theme.borderRadius,
            },
            '& .mainpageColor': {
                '& .trccMenuItem': {
                    background: theme.mainpageBgColor,
                },
                '& svg': {
                    color: theme.mainpageColor,
                },
            },
            '& .notesColor': {
                '& .trccMenuItem': {
                    background: theme.notesBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.notesColor,
                },
                '& svg': {
                    color: theme.notesColor,
                },
            },
            '& .callsColor': {
                '& .trccMenuItem': {
                    background: theme.callsBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.callsColor,
                },
                '& svg': {
                    color: theme.callsColor,
                },
            },
            '& .mailColor': {
                '& .trccMenuItem': {
                    background: theme.mailBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.mailColor,
                },
                '& svg': {
                    color: theme.mailColor,
                },
            },
            '& .messageColor': {
                '& .trccMenuItem': {
                    background: theme.messageBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.messageColor,
                },
                '& svg': {
                    color: theme.messageColor,
                },
            },
            '& .whatsappColor': {
                '& .trccMenuItem': {
                    background: theme.whatsappBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.whatsappColor,
                },
                '& svg': {
                    color: theme.whatsappColor,
                },
            },
            '& .reminderColor': {
                '& .trccMenuItem': {
                    background: theme.reminderBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.reminderColor,
                },
                '& svg': {
                    color: theme.reminderColor,
                },
            },
            '& .facebookColor': {
                '& .trccMenuItem': {
                    background: theme.facebookBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.facebookColor,
                },
                '& svg': {
                    color: theme.facebookColor,
                },
            },
            '& .chatColor': {
                '& .trccMenuItem': {
                    background: theme.chatBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.chatColor,
                },
                '& svg': {
                    color: theme.chatColor,
                },
            },
            '& .notificationColor': {
                '& .trccMenuItem': {
                    background: theme.notificationBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.notificationColor,
                },
                '& button': {
                    color: theme.notificationColor + ' !important',
                },
            },
            '& .softphoneColor': {
                '& .trccMenuItem': {
                    background: theme.softphoneBgColor,
                },
                '& .trccCommTypeLabel': {
                    color: theme.softphoneColor,
                },
                '& svg': {
                    color: theme.softphoneColor,
                },
            },
        },
        trccPluginBackgroundClass: {
            background: theme.background,
            '& p': {
                width: '36px',
                height: '36px',
                margin: 'auto',
            },
            '& svg': {
                verticalAlign: 'middle',
            },
            '& p:active': {
                background: theme.hoverColor,
                borderRadius: theme.borderRadius,
            },
            '& i': {
                //  marginLeft: theme.rightSpacing,
                color: theme.activeColor + ' !important',
                fontSize: theme.iconFontSize + ' !important',
            },
            '& button': {
                color: theme.activeColor + ' !important',
                verticalAlign: 'middle',
            },
            '& .notesIcon': {
                color: theme.activeColor + ' !important',
            },
        },
        trccPluginDisabledClass: {
            pointerEvents: 'none',
            ' & i': {
                color: theme.disableColor + ' !important',
            },
            '& button': {
                color: theme.disableColor + ' !important',
            },
        },
        trccPluginActive: {
            //background: theme.selectedColor,
            borderRadius: theme.borderRadius,
            '& .trccCommTypeLabel': {
                fontWeight: '700',
            },
        },
        trccPluginCommSeperator: {
            borderTop: `1px solid ${theme.seperatorColor}`,
            margin: 'auto',
            width: '72%',
        },
        trccPluginMainPage: {
            padding: '0px !important',
            marginBottom: '0px !important',
        },
        trccPluginMainPageSeperator: {
            marginTop: '5px !important',
        },
    }
})
