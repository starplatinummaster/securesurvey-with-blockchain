import React from 'react';
import { useNavigate } from "react-router-dom";
import BannerBackground from "../Assets/home-banner-background.png";
import AboutBackground from "../Assets/about-background.png";
import Logo from '../Assets/Logo_2.png'; 

const TermsAndConditions = () => {
  return (
    <>
    <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
      </header>
    <div className="terms-page-container">
      <div className="home-bannerImage-container">
        <img src={BannerBackground} alt="Banner Background" />
      </div>
      <div className="about-background-image-container">
        <img src={AboutBackground} alt="About Background" />
      </div>
      <div className="terms-container">
        <h1>Terms and Conditions</h1>
        <p>
1. Acceptance of Terms
By participating in surveys on this platform, you agree to comply with and be bound by the following terms and conditions. If you do not agree with any part of these terms, please refrain from using our services.

2. User Eligibility
Participants must be 18 years of age or older to participate in surveys. By taking part, you confirm that you meet this requirement.

3. Survey Participation
Participation in surveys is voluntary. You are free to choose whether or not to participate in any survey.
You agree to provide accurate and honest responses. Misleading or false information may lead to the suspension of your account or loss of eligibility to participate in future surveys.
4. Confidentiality
All survey responses will be treated as confidential and will only be used for the purposes described in each survey.
We will not share your personal information or responses with third parties without your consent, except as required by law.
5. Data Collection and Use
By participating in a survey, you consent to the collection, use, and processing of your responses for research, statistical, or business purposes.
Your data may be anonymized and aggregated for analysis purposes. Personal identifying information will not be disclosed.
6. Rewards and Compensation
Some surveys may offer compensation or rewards for participation. These rewards will be clearly stated before you begin the survey.
Failure to provide honest and complete answers may disqualify you from receiving any rewards or compensation.
7. Termination of Participation
We reserve the right to terminate or suspend your access to the platform if you breach any of these terms or engage in behavior that is unlawful or harmful to the platform or other users.
You may terminate your account at any time by contacting customer support or through the account deletion option in your profile.
8. User Conduct
You agree not to use the platform to submit inappropriate or offensive content, including but not limited to discriminatory, harmful, or misleading information.
Any attempt to manipulate survey results for fraudulent purposes is strictly prohibited.
9. Liability
The platform is provided "as is" without warranties of any kind. We do not guarantee that participation in surveys will lead to any specific outcome or reward.
We are not responsible for any damages or losses that may occur as a result of your participation in surveys.
10. Changes to Terms
We reserve the right to update or modify these terms and conditions at any time. Any changes will be posted on this page, and your continued use of the platform constitutes your acceptance of such changes.

11. Contact Us
If you have any questions about these terms, please contact our support team at support@surveysplatform.com.
        </p>
      </div>
    </div>
    </>
  );
};

export default TermsAndConditions;
