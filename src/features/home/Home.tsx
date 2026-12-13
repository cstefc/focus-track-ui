import {alpha, Avatar, Box, Button, Card, CardHeader, CardContent, Divider, Grid, Stack, Typography} from "@mui/material";
import HomeCard from "@/features/home/components/HomeCard";
import {getAuth, signInWithPopup} from "firebase/auth";
import {useTranslation} from "react-i18next";
import React, {JSX} from "react";
import {Providers} from "@/config/firebase";
import {useNavigate} from "react-router-dom";

export default function Home(): JSX.Element {
    const {t} = useTranslation("home");
    const cards: string[] = ["success", "productivity", "tracking"]
    const currentUser = getAuth().currentUser;
    const navigate = useNavigate();

    async function onLogin (){
        if (!currentUser){
            await signInWithPopup(getAuth(), Providers.google)
            navigate("/");
        }else{
            navigate("/projects");
        }
    }

    return (
        <Grid container spacing={{xs: 4, md: 6}} sx={{p: {xs: 2, sm: 4, md: 10}}}>
            <Grid size={{xs: 12, md: 6}}>
                <Typography variant={"body1"} color={"primary"}>{t("hero.tagline")}</Typography>
                <Typography variant={"h3"} sx={{fontSize: {xs: "2rem", sm: "2.5rem", md: "3rem"}}}>{t("hero.title")}</Typography>
                <Typography variant={"body1"} color={'text.secondary'}>{t("hero.text")}</Typography>
                <Stack direction={{xs: "column", sm: "row"}} spacing={2} sx={{pt: 1, pb: 1}}>
                    <Button variant="contained" color="primary" onClick={onLogin}>{t("button.continueWithGoogle")}</Button>
                    <Button variant="outlined" color="text.secondary">{t("button.seeHowItWorks")}</Button>
                </Stack>
                <Typography variant={"caption"} color={"text.secondary"}>{t("hero.caption")}</Typography>
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
                <Card title={'test'}>
                    <CardHeader title={t("preview.title")}/>
                    <CardContent>
                        <Typography variant={"body2"} color={"primary"}>
                            {t("preview.text")}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Divider sx={{width:'100%'}}/>
            <Grid size={12}>
                <Stack direction={"column"} sx={{justifyContent:'start'}}>
                    <Typography variant={"h4"}>{t("howItWorks.title")}</Typography>
                    <Typography variant={"body1"}>{t("howItWorks.subtitle")}</Typography>
                </Stack>
                <Grid container spacing={{xs: 2, md: 12}} sx={{justifyContent:'space-around', pt: 2}}>
                    <Grid size={{xs: 12, md: 4}}>
                        <Card>
                            <CardHeader title={<>
                                <Typography variant={"body1"} color={"primary"}>{t("howItWorks.organise.label")}</Typography>
                                <Typography variant={"h5"}>{t("howItWorks.organise.title")}</Typography>
                            </>}/>
                            <CardContent>
                                <Typography variant={"body2"}>
                                    {t("howItWorks.organise.text")}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Card>
                            <CardHeader title={<>
                                <Typography variant={"body1"} color={"secondary"}>{t("howItWorks.plan.label")}</Typography>
                                <Typography variant={"h5"}>{t("howItWorks.plan.title")}</Typography>
                            </>}/>
                            <CardContent>
                                <Typography variant={"body2"}>
                                    {t("howItWorks.plan.text")}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Card>
                            <CardHeader title={<>
                                <Typography variant={"body1"} color={"ternary"}>{t("howItWorks.reflect.label")}</Typography>
                                <Typography variant={"h5"}>{t("howItWorks.reflect.title")}</Typography>
                            </>}/>
                            <CardContent>
                                <Typography variant={"body2"}>
                                    {t("howItWorks.reflect.text")}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Grid>
            <Divider sx={{width:'100%'}}/>
            <Grid size={12}>
                <Typography variant={"h4"}>{t("realLife.title")}</Typography>
                <Grid container spacing={{xs: 3, md: 12}} sx={{pt:2}}>
                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant={"h6"}>{t("realLife.ideas.title")}</Typography>
                        <Typography variant={"body2"} color={"text.secondary"}>{t("realLife.ideas.text")}</Typography>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant={"h6"}>{t("realLife.estimates.title")}</Typography>
                        <Typography variant={"body2"}>{t("realLife.estimates.text")}</Typography>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant={"h6"}>{t("realLife.mobile.title")}</Typography>
                        <Typography variant={"body2"}>{t("realLife.mobile.text")}</Typography>
                    </Grid>
                </Grid>
            </Grid>
            <Card sx={{width: '100%', bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12), border: 1, borderColor: (theme) => alpha(theme.palette.primary.main, 0.4)}}>
                <CardContent>
                    <Stack direction={{xs: "column", sm: "row"}} spacing={2} sx={{justifyContent:'space-between', alignItems: {sm: "center"}, width:'100%', p: {xs: 0, sm: 2}}} color={"primary"}>
                        <Stack direction={"column"}>
                            <Typography variant={"h5"}>{t("cta.title")}</Typography>
                            <Typography variant={"body2"} color={"text.secondary"}>{t("cta.text")}</Typography>
                        </Stack>
                        <Button variant="contained" color="primary" onClick={onLogin}>{t("button.continueWithGoogle")}</Button>
                    </Stack>
                </CardContent>
            </Card>
        </Grid>
    );
}
