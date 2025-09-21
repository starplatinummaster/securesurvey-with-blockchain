import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { HiOutlineBars3 } from "react-icons/hi2";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import AssignmentIcon from "@mui/icons-material/Assignment";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import InsightsIcon from "@mui/icons-material/Insights";

import AccountCircleIcon from '@mui/icons-material/AccountCircle'; // Profile Icon

const Navbar = ({ username }) => {
  const [openMenu, setOpenMenu] = useState(false);

  const menuOptions = [
    { text: "About", icon: <InfoIcon />, link: "/about" },
    { text: "Surveys", icon: <AssignmentIcon />, link: "/topsurveylist" },
    { text: "New", icon: <AssignmentIcon />, link: "/upcoming" },
    { text: "Insights", icon: <InsightsIcon />, link: "analytics" },
    { text: "Contact", icon: <PhoneRoundedIcon />, link: "/contact" },
    { text: "Profile", icon: <AccountCircleIcon />, link: "/profile" } 
  ];

  return (
    <nav>
      <div className="navbar-links-container">
        {menuOptions.map((option, index) => (
          <Link key={index} to={option.link}>
            {option.icon}
            {option.text}
          </Link>
        ))}
      </div> 
      <div className="navbar-menu-container">
        <HiOutlineBars3 onClick={() => setOpenMenu(true)} />
      </div>
      <Drawer open={openMenu} onClose={() => setOpenMenu(false)} anchor="right">
        <Box
          sx={{ width: 250 }}
          role="presentation"
          onClick={() => setOpenMenu(false)}
          onKeyDown={() => setOpenMenu(false)}
        >
          <List>
            {menuOptions.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton component={Link} to={item.link}>
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
        </Box>
      </Drawer>
    </nav>
  );
};

export default Navbar;
