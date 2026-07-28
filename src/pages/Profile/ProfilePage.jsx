import MainLayout from "../../components/layout/MainLayout";
import PageWrapper from "../../components/common/PageWrapper";

import ProfileHero from "../../components/profile/ProfileHero";
import AvatarCard from "../../components/profile/AvatarCard";
import PersonalInfoCard from "../../components/profile/PersonalInfoCard";
import SecurityCard from "../../components/profile/SecurityCard";
import AccountInfoCard from "../../components/profile/AccountInfoCard";


function ProfilePage() {
    return (
        <MainLayout showSearch={false}>

            <PageWrapper>

                <div className="space-y-8">

                    <ProfileHero />

                    <div className="grid lg:grid-cols-3 gap-8">

                        <AvatarCard />

                        <div className="lg:col-span-2">

                            <PersonalInfoCard />

                        </div>

                    </div>

                    <SecurityCard />

                    <AccountInfoCard />


                </div>

            </PageWrapper>

        </MainLayout>
    );
}

export default ProfilePage;