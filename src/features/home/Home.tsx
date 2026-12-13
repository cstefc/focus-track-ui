import {Avatar, Box, Button, Grid, Stack, Typography} from "@mui/material";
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
                <Typography variant={"body1"} color={"primary"}>Plan - Do - Reflect</Typography>
                <Typography variant={"h3"} sx={{fontSize: {xs: "2rem", sm: "2.5rem", md: "3rem"}}}>Turn your goals into a day you can actually do.</Typography>
                <Typography variant={"body1"} color={'text.secondary'}>Focus Track splits the areas of your life into goals and small steps, puts them in your day, and helps you learn from how it went.</Typography>
                <Stack direction={{xs: "column", sm: "row"}} spacing={2} sx={{pt: 1, pb: 1}}>
                    <Button variant="contained" color="primary" onClick={onLogin}>Continue with Google</Button>
                    <Button variant="outlined" color="text.secondary">See how it works</Button>
                </Stack>
                <Typography variant={"caption"} color={"text.secondary"}>Free to use. Sign in with your Google account, nothing to install</Typography>
            </Grid>
            <Grid size={{xs: 12, md: 6}}>
                <Card title={'test'}>
                    <CardHeader title={'TODO There will come an awesome project card here'}/>
                    <CardContent>
                        <Typography variant={"body2"} color={"primary"}>
                            With an even better body
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Divider sx={{width:'100%'}}/>
            <Grid size={12}>
                <Stack direction={"column"} sx={{justifyContent:'start'}}>
                    <Typography variant={"h4"}>How it works</Typography>
                    <Typography variant={"body1"}>Three small habits, one loop.</Typography>
                </Stack>
                <Grid container spacing={{xs: 2, md: 12}} sx={{justifyContent:'space-around', pt: 2}}>
                    <Grid size={{xs: 12, md: 4}}>
                        <Card>
                            <CardHeader title={<>
                                <Typography variant={"body1"} color={"primary"}>1 - Organise</Typography>
                                <Typography variant={"h5"}>Split life into areas</Typography>
                            </>}/>
                            <CardContent>
                                <Typography variant={"body2"}>
                                    Programming, sport, home: each area holds goals, and each goal hold small steps you can finish in one sitting.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Card>
                            <CardHeader title={<>
                                <Typography variant={"body1"} color={"secondary"}>2 - Plan</Typography>
                                <Typography variant={"h5"}>Put steps in your day</Typography>
                            </>}/>
                            <CardContent>
                                <Typography variant={"body2"}>
                                    Pick a step, give it a time, and see you day take shape. Unplanned steps wait in "Up next".
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Card>
                            <CardHeader title={<>
                                <Typography variant={"body1"} color={"ternary"}>3 - Reflect</Typography>
                                <Typography variant={"h5"}>Learn on how it went</Typography>
                            </>}/>
                            <CardContent>
                                <Typography variant={"body2"}>
                                    Mark a block done, note how it went, and see where your time really goes each week.
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </Grid>
            <Divider sx={{width:'100%'}}/>
            <Grid size={12}>
                <Typography variant={"h4"}>Made for real life</Typography>
                <Grid container spacing={{xs: 3, md: 12}} sx={{pt:2}}>
                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant={"h6"}>Ideas without pressure</Typography>
                        <Typography variant={"body2"} color={"text.secondary"}>Keep goals you're not ready for as ideas. Add notes, now, start them when the time is right.</Typography>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant={"h6"}>Estimates that get better</Typography>
                        <Typography variant={"body2"}>Compare planned time with the time things really took, so your next plan is more honest.</Typography>
                    </Grid>
                    <Grid size={{xs: 12, md: 4}}>
                        <Typography variant={"h6"}>On your phone too</Typography>
                        <Typography variant={"body2"}>Check your day, finish a book and log it seconds, wherever you are.</Typography>
                    </Grid>
                </Grid>
            </Grid>
            <Card sx={{width: '100%', bgcolor: (theme) => alpha(theme.palette.primary.main, 0.12), border: 1, borderColor: (theme) => alpha(theme.palette.primary.main, 0.4)}}>
                <CardContent>
                    <Stack direction={{xs: "column", sm: "row"}} spacing={2} sx={{justifyContent:'space-between', alignItems: {sm: "center"}, width:'100%', p: {xs: 0, sm: 2}}} color={"primary"}>
                        <Stack direction={"column"}>
                            <Typography variant={"h5"}>Start with one goal today.</Typography>
                            <Typography variant={"body2"} color={"text.secondary"}>It takes a minute to set up your first area and step.</Typography>
                        </Stack>
                        <Button variant="contained" color="primary" onClick={onLogin}>Continue with Google</Button>
                    </Stack>
                </CardContent>
            </Card>
        </Grid>
    );
}
