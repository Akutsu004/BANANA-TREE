import { useState } from 'react';
import svgPathsDoctor from "../imports/svg-4215pobdy5";
import svgPathsAdmin from "../imports/svg-mcluuyz340";
import imgImage5 from "figma:asset/5017518084d8e2da3eb7a4d8843f9a47b53a628c.png";

interface RegistrationPageProps {
  onNavigateToLogin: () => void;
  onRegister: (userType: 'doctor' | 'admin', formData: any) => void;
}

export function RegistrationPage({ onNavigateToLogin, onRegister }: RegistrationPageProps) {
  const [activeTab, setActiveTab] = useState<'doctor' | 'admin'>('doctor');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [doctorForm, setDoctorForm] = useState({
    fullName: '',
    doctorId: '',
    email: '',
    contactNumber: '',
    department: '',
    licenseNumber: '',
    password: '',
    confirmPassword: ''
  });

  const [adminForm, setAdminForm] = useState({
    fullName: '',
    adminId: '',
    email: '',
    contactNumber: '',
    password: '',
    confirmPassword: ''
  });

  const svgPaths = activeTab === 'doctor' ? svgPathsDoctor : svgPathsAdmin;
  const currentForm = activeTab === 'doctor' ? doctorForm : adminForm;
  const setCurrentForm = activeTab === 'doctor' ? setDoctorForm : setAdminForm;

  const handleInputChange = (field: string, value: string) => {
    setCurrentForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister(activeTab, currentForm);
  };

  return (
    <div className="bg-white relative w-[1400px] h-[888px] mx-auto">
      {/* Background Image */}
      <div 
        className="absolute h-[888px] top-0 object-cover pointer-events-none"
        style={{
          left: activeTab === 'doctor' ? '-340px' : '-376px',
          width: activeTab === 'doctor' ? '1777px' : '1776px'
        }}
      >
        <img 
          alt="" 
          className="absolute inset-0 max-w-none object-center object-cover pointer-events-none w-full h-full" 
          src={imgImage5} 
        />
      </div>
      
      {/* Background Overlay */}
      <div 
        className="absolute bg-[rgba(143,208,198,0.32)] left-0"
        style={{
          height: activeTab === 'doctor' ? '905px' : '888px',
          top: activeTab === 'doctor' ? '-17px' : '0px',
          width: activeTab === 'doctor' ? '1391px' : '1400px'
        }}
      >
        {activeTab === 'doctor' && (
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none" />
        )}
      </div>
      
      {/* Green Sidebar */}
      <div className="absolute bg-[#2a7a6e] h-[888px] left-0 top-0 w-[484px]" />
      
      {/* Main Form Container */}
      <div 
        className="absolute bg-[rgba(255,255,255,0.56)] h-[775px] rounded-[8px] shadow-[10px_4px_4px_0px_rgba(0,0,0,0.25)] w-[842px]"
        style={{
          left: activeTab === 'doctor' ? '508px' : '505px',
          top: activeTab === 'doctor' ? '40px' : '46px'
        }}
      />
      
      {/* Back to Log In */}
      <button
        onClick={onNavigateToLogin}
        className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.3] left-[1158px] not-italic text-[#2a7a6e] text-[22px] text-nowrap top-[776px] whitespace-pre hover:underline cursor-pointer"
      >
        Back to Log In
      </button>
      
      {/* SignUp Button */}
      <button
        onClick={handleSubmit}
        className="absolute bg-[#2a7a6e] h-[50px] left-[816px] rounded-[15px] top-[739px] w-[227px] hover:bg-[#245a50] transition-colors cursor-pointer flex items-center justify-center"
      >
        <span className="font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] text-[20px] text-nowrap text-white">
          SignUp
        </span>
      </button>
      
      {/* Register an Account Text */}
      <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[42px] text-[40px] text-nowrap text-white top-[550px] whitespace-pre">Register an Account</p>
      
      {/* Logo Container */}
      <div className="absolute bg-[#d9d9d9] h-[293px] left-[95px] rounded-[146.5px] top-[238px] w-[295px] flex items-center justify-center"></div>
      <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[190px] text-[40px] text-black text-nowrap top-[360px] whitespace-pre">Logo</p>
      
      {/* Tab Headers */}
      <button
        onClick={() => setActiveTab('doctor')}
        className={`absolute font-['Montserrat:Regular',_sans-serif] font-normal h-[51px] leading-[normal] left-[654px] text-[40px] top-[80px] w-[171px] ${activeTab === 'doctor' ? 'text-black' : 'text-gray-500'} hover:text-black transition-colors cursor-pointer`}
      >
        Doctor
      </button>
      <button
        onClick={() => setActiveTab('admin')}
        className={`absolute font-['Montserrat:Regular',_sans-serif] font-normal leading-[normal] left-[995px] text-[40px] text-nowrap top-[80px] whitespace-pre ${activeTab === 'admin' ? 'text-black' : 'text-gray-500'} hover:text-black transition-colors cursor-pointer`}
      >
        Admin
      </button>
      
      {/* Active Tab Underline */}
      <div 
        className="absolute"
        style={{
          left: activeTab === 'doctor' ? '654px' : '995px',
          top: activeTab === 'doctor' ? '125px' : '126px',
          width: activeTab === 'doctor' ? '135px' : '138px',
          height: activeTab === 'doctor' ? '6px' : '7px'
        }}
      >
        <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox={activeTab === 'doctor' ? "0 0 135 6" : "0 0 138 7"}>
          <path 
            clipRule="evenodd" 
            d={activeTab === 'doctor' ? svgPaths.pb837100 : svgPaths.p3a04ae00} 
            fill="#2A7A6E" 
            fillRule="evenodd" 
            id="Vector" 
          />
        </svg>
      </div>

      {/* Form Fields */}
      {activeTab === 'doctor' ? (
        <>
          {/* Full Name */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black pointer-events-none top-[180px]">Full Name</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[204px] w-[444px] pointer-events-auto">
            <input
              type="text"
              value={doctorForm.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter full name"
            />
          </div>
          <div className="absolute left-[703px] w-[24px] h-[24px] top-[174px] pointer-events-none">
            <div className="absolute inset-[16.667%]">
              <div className="absolute inset-[-6.25%]">
                <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                  <g id="Group">
                    <path d={svgPaths.p36395980} id="Vector" stroke="black" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p372d2a00} id="Vector_2" stroke="black" strokeWidth="2" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Doctor ID */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black text-nowrap top-[248px] whitespace-pre pointer-events-none">Doctor ID</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[272px] w-[444px] pointer-events-auto">
            <input
              type="text"
              value={doctorForm.doctorId}
              onChange={(e) => handleInputChange('doctorId', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter doctor ID"
            />
          </div>
          <div className="absolute left-[707px] w-[24px] h-[24px] top-[242px] pointer-events-none">
            <div className="absolute inset-[10.59%_12.5%_12.5%_12.5%]">
              <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 19">
                <g id="Group">
                  <path clipRule="evenodd" d={svgPaths.p20d62900} fill="black" fillRule="evenodd" id="Vector" />
                  <path clipRule="evenodd" d={svgPaths.p11871580} fill="black" fillRule="evenodd" id="Vector_2" />
                </g>
              </svg>
            </div>
          </div>

          {/* Email Address */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black text-nowrap top-[316px] whitespace-pre pointer-events-none">Email Address</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[340px] w-[444px] pointer-events-auto">
            <input
              type="email"
              value={doctorForm.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter email address"
            />
          </div>
          <div className="absolute left-[710px] w-[18px] h-[18px] top-[316px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
              <g clipPath="url(#clip0_1_91)" id="clarity:email-line">
                <path d={svgPaths.p2bc1fc00} fill="black" id="Vector" />
              </g>
              <defs>
                <clipPath id="clip0_1_91">
                  <rect fill="white" height="18" width="18" />
                </clipPath>
              </defs>
            </svg>
          </div>

          {/* Contact Number */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black text-nowrap top-[384px] whitespace-pre pointer-events-none">Contact Number</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[408px] w-[444px] pointer-events-auto">
            <input
              type="tel"
              value={doctorForm.contactNumber}
              onChange={(e) => handleInputChange('contactNumber', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter contact number"
            />
          </div>
          <div className="absolute left-[707px] w-[24px] h-[24px] top-[381px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="solar:phone-outline">
                <path clipRule="evenodd" d={svgPaths.p2b48b300} fill="black" fillRule="evenodd" id="Vector" />
              </g>
            </svg>
          </div>

          {/* Department */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black text-nowrap top-[452px] whitespace-pre pointer-events-none">Department</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[476px] w-[444px] pointer-events-auto">
            <input
              type="text"
              value={doctorForm.department}
              onChange={(e) => handleInputChange('department', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter department"
            />
          </div>
          <div className="absolute left-[708px] w-[24px] h-[24px] top-[449px] pointer-events-none">
            <div className="absolute inset-[12.5%_12.5%_0.78%_12.5%]">
              <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 21">
                <g id="Group">
                  <path clipRule="evenodd" d={svgPaths.p18cc0d00} fill="black" fillRule="evenodd" id="Vector_2" />
                </g>
              </svg>
            </div>
          </div>

          {/* License Number */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black text-nowrap top-[520px] whitespace-pre pointer-events-none">License Number</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[544px] w-[444px] pointer-events-auto">
            <input
              type="text"
              value={doctorForm.licenseNumber}
              onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter license number"
            />
          </div>
          <div className="absolute left-[706px] w-[24px] h-[24px] top-[517px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="material-symbols-light:license-outline">
                <path d={svgPaths.p10569e00} fill="black" id="Vector" />
              </g>
            </svg>
          </div>

          {/* Password */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[731px] text-[15px] text-black text-nowrap top-[588px] whitespace-pre pointer-events-none">Password</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[612px] w-[444px] pointer-events-auto">
            <input
              type={showPassword ? "text" : "password"}
              value={doctorForm.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 pr-12 outline-none text-black placeholder-gray-500"
              placeholder="Enter password"
            />
          </div>
          <div className="absolute left-[709px] w-[24px] h-[24px] top-[585px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mdi:password-outline">
                <path d={svgPaths.p17ca7b80} fill="black" id="Vector" />
              </g>
            </svg>
          </div>
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-[1109px] w-[24px] h-[24px] top-[619px] pointer-events-auto cursor-pointer hover:opacity-70 transition-opacity"
          >
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mi:eye-off">
                <path d={svgPaths.p20746200} fill="black" id="Vector" />
              </g>
            </svg>
          </button>

          {/* Confirm Password */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black text-nowrap top-[656px] whitespace-pre pointer-events-none">Confirm Password</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[680px] w-[444px] pointer-events-auto">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={doctorForm.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 pr-12 outline-none text-black placeholder-gray-500"
              placeholder="Confirm password"
            />
          </div>
          <div className="absolute left-[709px] w-[24px] h-[24px] top-[653px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mdi:password-outline">
                <path d={svgPaths.p17ca7b80} fill="black" id="Vector" />
              </g>
            </svg>
          </div>
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute left-[1109px] w-[24px] h-[24px] top-[687px] pointer-events-auto cursor-pointer hover:opacity-70 transition-opacity"
          >
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mi:eye-off">
                <path d={svgPaths.p20746200} fill="black" id="Vector" />
              </g>
            </svg>
          </button>
        </>
      ) : (
        <>
          {/* Admin Form Fields */}
          {/* Full Name */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[730px] text-[15px] text-black pointer-events-none top-[215px]">Full Name</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[238px] w-[444px] pointer-events-auto">
            <input
              type="text"
              value={adminForm.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter full name"
            />
          </div>
          <div className="absolute left-[704px] w-[24px] h-[24px] top-[209px] pointer-events-none">
            <div className="absolute inset-[16.667%]">
              <div className="absolute inset-[-6.25%]">
                <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                  <g id="Group">
                    <path d={svgPaths.p36395980} id="Vector" stroke="black" strokeLinejoin="round" strokeWidth="2" />
                    <path d={svgPaths.p372d2a00} id="Vector_2" stroke="black" strokeWidth="2" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Admin ID */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[731px] text-[15px] text-black text-nowrap top-[298px] whitespace-pre pointer-events-none">Admin ID</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[324px] w-[444px] pointer-events-auto">
            <input
              type="text"
              value={adminForm.adminId}
              onChange={(e) => handleInputChange('adminId', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter admin ID"
            />
          </div>
          <div className="absolute left-[707px] w-[24px] h-[24px] top-[295px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="material-symbols-light:id-card-outline">
                <path d={svgPaths.p2d528740} fill="black" id="Vector" />
              </g>
            </svg>
          </div>

          {/* Email Address */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[731px] text-[15px] text-black text-nowrap top-[381px] whitespace-pre pointer-events-none">Email Address</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[407px] w-[444px] pointer-events-auto">
            <input
              type="email"
              value={adminForm.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter email address"
            />
          </div>
          <div className="absolute left-[710px] w-[18px] h-[18px] top-[381px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
              <g clipPath="url(#clip0_1_91)" id="clarity:email-line">
                <path d={svgPaths.p2bc1fc00} fill="black" id="Vector" />
              </g>
              <defs>
                <clipPath id="clip0_1_91">
                  <rect fill="white" height="18" width="18" />
                </clipPath>
              </defs>
            </svg>
          </div>

          {/* Contact Number */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[731px] text-[15px] text-black text-nowrap top-[467px] whitespace-pre pointer-events-none">Contact Number</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[707px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[493px] w-[444px] pointer-events-auto">
            <input
              type="tel"
              value={adminForm.contactNumber}
              onChange={(e) => handleInputChange('contactNumber', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 outline-none text-black placeholder-gray-500"
              placeholder="Enter contact number"
            />
          </div>
          <div className="absolute left-[707px] w-[24px] h-[24px] top-[464px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="solar:phone-outline">
                <path clipRule="evenodd" d={svgPaths.p2b48b300} fill="black" fillRule="evenodd" id="Vector" />
              </g>
            </svg>
          </div>

          {/* Password */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[733px] text-[15px] text-black text-nowrap top-[554px] whitespace-pre pointer-events-none">Password</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[703px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[580px] w-[444px] pointer-events-auto">
            <input
              type={showPassword ? "text" : "password"}
              value={adminForm.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 pr-12 outline-none text-black placeholder-gray-500"
              placeholder="Enter password"
            />
          </div>
          <div className="absolute left-[707px] w-[24px] h-[24px] top-[550px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mdi:password-outline">
                <path d={svgPaths.p17ca7b80} fill="black" id="Vector" />
              </g>
            </svg>
          </div>
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-[1107px] w-[24px] h-[24px] top-[587px] pointer-events-auto cursor-pointer hover:opacity-70 transition-opacity"
          >
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mi:eye-off">
                <path d={svgPaths.p20746200} fill="black" id="Vector" />
              </g>
            </svg>
          </button>

          {/* Confirm Password */}
          <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[731px] text-[15px] text-black text-nowrap top-[640px] whitespace-pre pointer-events-none">Confirm Password</p>
          <div className="absolute bg-[rgba(143,208,198,0.2)] h-[38px] left-[704px] rounded-[15px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[669px] w-[444px] pointer-events-auto">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={adminForm.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              className="w-full h-full bg-transparent rounded-[15px] px-4 pr-12 outline-none text-black placeholder-gray-500"
              placeholder="Confirm password"
            />
          </div>
          <div className="absolute left-[707px] w-[24px] h-[24px] top-[637px] pointer-events-none">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mdi:password-outline">
                <path d={svgPaths.p17ca7b80} fill="black" id="Vector" />
              </g>
            </svg>
          </div>
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute left-[1107px] w-[24px] h-[24px] top-[676px] pointer-events-auto cursor-pointer hover:opacity-70 transition-opacity"
          >
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <g id="mi:eye-off">
                <path d={svgPaths.p20746200} fill="black" id="Vector" />
              </g>
            </svg>
          </button>
        </>
      )}
    </div>
  );
}