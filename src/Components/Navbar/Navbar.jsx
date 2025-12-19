import { IoMenuOutline } from "react-icons/io5";
import { FaRegUserCircle, FaRegHeart } from "react-icons/fa";
import { FaRegAddressBook } from "react-icons/fa6";
import { MdOutlineDevices } from "react-icons/md";
import { LuCodesandbox } from "react-icons/lu";
import { PiMedalLight } from "react-icons/pi";
import { RiCustomerService2Line } from "react-icons/ri";
import { AiOutlineLogout, AiOutlineLogin } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  List,
  ListItem,
  useDisclosure,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { ContextProvider } from "../../Context/Context";
import Account from "../auth/Account";
import axios from "axios";
import { SERVER_URL } from "../../App";
import ProductCard from "../ProductCard";
import SearchBar from "./SearchBar";



const Navbar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isAuth, setIsAuth, token, setToken } = useContext(ContextProvider);

  const [isHovered, setIsHovered] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [query, setQuery] = useState("");
  const [window, setWindow] = useState(false);
  const [data, setData] = useState(null);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const [openCategory, setOpenCategory] = useState(null);

  
const navigate = useNavigate();

  const toggleCategory = (name) => {
    setOpenCategory(openCategory === name ? null : name);
  };


  const Links = [
    { name: "home", link: "/" },
    { name: "wishlist", link: "/mens" },
    { name: "cart", link: "/womens" },
    { name: "electronics", link: "/electronics" },
    { name: "Furniture", link: "/jewellery" },
  ];

  const dataForSidebar = [
    { icon: <FaRegUserCircle className="w-8 h-8" />, name: "My Profile", link: "/profile" },
    { icon: <FaRegAddressBook className="w-8 h-8" />, name: "My Address", link: "/address" },
    { icon: <LuCodesandbox className="w-8 h-8" />, name: "My Orders", link: "/" },
    { icon: <PiMedalLight className="w-8 h-8" />, name: "My Rewards", link: "/" },
    { icon: <FaRegHeart className="w-8 h-8" />, name: "My Wishlist", link: "/" },
    { icon: <MdOutlineDevices className="w-8 h-8" />, name: "My Device & Plan", link: "/" },
    { icon: <RiCustomerService2Line className="w-8 h-8" />, name: "My Services Request", link: "/" },
  ];

      const categories = [
      {
        name: "ELECTRONICS",
        sub: ["Mobiles", "Laptops", "Headphones", "Cameras"]
      },
      {
        name: "FURNITURE",
        sub: ["Men", "Women", "Kids", "Footwear"]
      },
      {
        name: "HOME APPLIANCES",
        sub: ["Refrigerators", "Washing Machines", "Microwaves"]
      }
    ];
    const categoryRoutes = {
      Mobiles: "/mobile",
      Laptops: "/category/laptops",
      Headphones: "/category/headphones",
      Cameras: "/category/cameras",

      Men: "/category/men",
      Women: "/category/women",
      Kids: "/category/kids",
      Footwear: "/category/footwear",

      Refrigerators: "/category/refrigerators",
      "Washing Machines": "/category/washing-machines",
      Microwaves: "/category/microwaves",
    };


  const fetchData = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/product?q=${query}`);
      setData(res.data.product);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    const delay = setTimeout(fetchData, 500);
    return () => clearTimeout(delay);
  }, [query]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    setWindow(value !== "");
  };

  const handleLogout = () => {
    setIsAuth(false);
    setShowPopup(false);
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <>
      {/* SIDEBAR */}
      <Drawer placement="left" onClose={onClose} isOpen={isOpen}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton
            color="black"
            bg="gray.200"     
            _hover={{
              bg: "gray.300",
              color: "red",
            }}
            _focus={{
              boxShadow: "none",
            }}
            borderRadius="md"
          />

          <DrawerHeader borderBottomWidth="1px">Menu</DrawerHeader>
         <DrawerBody p={0} className="flex flex-col h-full">

          {/* TOP CONTENT */}
          <div className="px-4 pt-4">

            {/* 🔸 HEADING */}
            <h2 className="text-gray-600 text-lg font-semibold mb-3">
              All Categories
            </h2>

            {/* 🔸 CATEGORY LIST */}
            <div className="space-y-2">
              {categories.map((cat) => (
            <div key={cat.name}>
              
              {/* CATEGORY HEADER */}
              <button
                onClick={() =>
                  setOpenCategory(openCategory === cat.name ? null : cat.name)
                }
                className="w-full flex justify-between py-2 font-semibold text-black"
              >
                {cat.name}
                <span>{openCategory === cat.name ? "▲" : "▼"}</span>
              </button>

              {/* SUB CATEGORIES */}
              {openCategory === cat.name && (
                <div className="pl-4 space-y-1">
                  {cat.sub.map((sub) => (
                    <p
                      key={sub}
                      onClick={() => {
                        onClose();                         // close drawer
                        navigate(categoryRoutes[sub]);    // navigate
                      }}
                      className="text-orange-500 cursor-pointer hover:underline"
                    >
                      {sub}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}

            </div>

            {/*  DIVIDER */}
            <hr className="my-4" />

            {/*  MAIN LINKS (HOME, MENS...) */}
            <List>
              {Links.map((e, i) => (
                <ListItem key={i}>
                  <Link to={e.link}>
                    <Button
                      w="100%"
                      justifyContent="flex-start"
                      bg="none"
                      textTransform="uppercase"
                      onClick={onClose}
                    >
                      {e.name}
                    </Button>
                  </Link>
                </ListItem>
              ))}
            </List>
          </div>

     {/* 🌊 BOTTOM WAVE DESIGN */}
<div className="mt-auto relative">
  <svg
    viewBox="0 0 1440 120"
    className="w-full h-[90px]"
    preserveAspectRatio="none"
  >
    {/* Light orange back wave */}
    <path
      fill="#FDBA74"
      d="M0,40 C240,80 480,0 720,20 960,40 1200,80 1440,30 L1440,120 L0,120 Z"
    />

    {/* Dark orange front wave */}
    <path
      fill="#F97316"
      d="M0,60 C240,20 480,80 720,50 960,20 1200,40 1440,60 L1440,120 L0,120 Z"
    />
  </svg>

  <p className="absolute bottom-3 w-full text-center text-white font-semibold">
    © PRAKSH TRADERS
  </p>
</div>


</DrawerBody>

        </DrawerContent>
      </Drawer>

      {/* NAVBAR */}
      
      <header className="fixed top-0 left-0 w-full bg-black text-white z-50 shadow-md">
        <nav className="container mx-auto flex items-center justify-between px-5 py-4">

          {/* LEFT SECTION */}
          <div className="flex items-center gap-10">

            {/* MOBILE MENU (LEFT MOST) */}
            <button onClick={onOpen} className="md:hidden">
              <IoMenuOutline className="w-8 h-8" />
            </button>

            {/* LOGO */}
            <Link to="/">
              <img
                src="../src/assets/images/logo.png"
                alt="logo"
                width="220"
              />
            </Link>

            {/* DESKTOP MENU (AFTER LOGO) */}
            <button onClick={onOpen} className="hidden md:flex">
              <IoMenuOutline className="w-8 h-8" />
            </button>
          </div>

          {/* SEARCH DESKTOP */}
          <div className="hidden md:flex flex-1 mx-6 relative">
            <SearchBar handleSearch={handleSearch} window={window} data={data} />
            {window && (
              <div className="absolute top-full left-0 bg-white text-black w-full z-10">
                {data?.length
                  ? data.map((e, i) => <ProductCard key={i} {...e} />)
                  : <p className="p-2">No results</p>}
              </div>
            )}
          </div>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-6">
            <button className="md:hidden" onClick={() => setMobileSearchOpen(!mobileSearchOpen)}>
              <CiSearch className="w-7 h-7" />
            </button>

            <Link to="/wishlist">
              <FaRegHeart className="w-6 h-6" />
            </Link>

            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative"
            >
              <FaUser className="w-6 h-6" />
              {isHovered && (
                <div className="absolute right-0 top-full bg-slate-900 p-4 w-72 z-20">
                  {dataForSidebar.map((e, i) => (
                    <Link key={i} to={e.link} className="flex gap-4 py-2">
                      {e.icon}
                      {e.name}
                    </Link>
                  ))}
                  {token && isAuth ? (
                    <button onClick={handleLogout} className="flex gap-3 mt-3">
                      <AiOutlineLogout /> Logout
                    </button>
                  ) : (
                    <button onClick={() => setShowPopup(true)} className="flex gap-3 mt-3">
                      <AiOutlineLogin /> Login
                    </button>
                  )}
                </div>
              )}
            </div>

            <Link to="/cart">
              <FaShoppingCart className="w-6 h-6" />
            </Link>
          </div>
        </nav>
      </header>
      {/* 🔥 Animated Announcement Bar */}
<div
  style={{
    width: "100%",
    background: "linear-gradient(90deg, #FFD60A, #ffb700)",
    color: "#000",
    fontWeight: 600,
    letterSpacing: "0.7px",
    padding: "12px 0",
    paddingTop : "10px",
    position: "fixed",
    top: "80px",
    zIndex: 40,
    whiteSpace: "nowrap",
    overflow: "hidden",
    left: 0,
  }}
>

  <style>
  {`
    .marquee {
      overflow: hidden;
      width: 100%;
      white-space: nowrap;
    }

    .marquee-track {
      display: flex;
      width: max-content;
      animation: marquee 15s linear infinite;
    }

    .marquee-text {
      padding-right: 60px;
      font-weight: 600;
    }

    @keyframes marquee {
      0% {
        transform: translateX(0%);
      }
      100% {
        transform: translateX(-50%);
      }
    }
  `}
</style>

<div className="marquee">
  <div className="marquee-track">
    <div className="marquee-text">
      🚚💨 Mega Sale Today! • Free Delivery on ALL Orders! • Extra 10% OFF on Gaming PCs 🔥 • Limited Time Offer ⚡
    </div>
    <div className="marquee-text">
      🚚💨 Mega Sale Today! • Free Delivery on ALL Orders! • Extra 10% OFF on Gaming PCs 🔥 • Limited Time Offer ⚡
    </div>
  </div>
</div>

</div>


      {/* MOBILE SEARCH */}
      {mobileSearchOpen && (
        <div className="md:hidden mt-[80px] p-4 bg-white">
          <SearchBar autoFocus />
        </div>
      )}

      {/* LOGIN POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex justify-center items-center">
          <Account onClose={() => setShowPopup(false)} />
        </div>
      )}

     <div className="pt-[140px]" />

    </>
  );
};

export default Navbar;
