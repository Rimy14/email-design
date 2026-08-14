// Prebuilt Email Templates for Unlayer Editor

export const announcementTemplate = {
  counters: {
    u_row: 1,
    u_column: 1,
    u_content_text: 2,
    u_content_button: 1
  },
  body: {
    id: "announcement_body",
    rows: [
      {
        id: "announcement_row_1",
        cells: [1],
        columns: [
          {
            id: "announcement_col_1",
            contents: [
              {
                id: "ann_img",
                type: "image",
                values: {
                  containerPadding: "20px 10px 10px",
                  src: {
                    url: "https://assets.unlayer.com/projects/139/1676495528722-apple_logo_circle_f5f5f7-000_2x.png",
                    width: 60,
                    height: 60,
                    maxWidth: "10%",
                    autoWidth: false
                  },
                  textAlign: "center"
                }
              },
              {
                id: "ann_heading",
                type: "text",
                values: {
                  containerPadding: "20px 20px 10px",
                  color: "#111827",
                  textAlign: "center",
                  text: "<h1 style=\"font-size: 32px; font-weight: 800; font-family: sans-serif; margin: 0; color: #1f2937;\">Weekly Announcement</h1>"
                }
              },
              {
                id: "ann_desc",
                type: "text",
                values: {
                  containerPadding: "10px 40px 20px",
                  color: "#4b5563",
                  textAlign: "center",
                  text: "<p style=\"font-size: 16px; font-family: sans-serif; line-height: 1.6; margin: 0;\">We are thrilled to share some exciting news with you this week! Hover over the elements or use the visual tools on the right to edit this design and insert your custom marketing messaging.</p>"
                }
              },
              {
                id: "ann_btn",
                type: "button",
                values: {
                  containerPadding: "20px",
                  href: {
                    name: "web",
                    values: { href: "https://example.com", target: "_blank" }
                  },
                  buttonColors: {
                    color: "#FFFFFF",
                    backgroundColor: "#6366f1",
                    hoverColor: "#FFFFFF",
                    hoverBackgroundColor: "#4f46e5"
                  },
                  size: { autoWidth: true, width: "100%" },
                  fontSize: "16px",
                  textAlign: "center",
                  padding: "12px 28px",
                  borderRadius: "8px",
                  text: "Discover More"
                }
              }
            ],
            values: {
              padding: "20px",
              backgroundColor: "#ffffff"
            }
          }
        ],
        values: {
          backgroundColor: "#f3f4f6",
          padding: "40px 10px"
        }
      }
    ]
  }
};

export const eCommerceShowcaseTemplate = {
  counters: {
    u_row: 4,
    u_column: 4,
    u_content_text: 6,
    u_content_image: 4,
    u_content_button: 3
  },
  body: {
    id: "ecommerce_body",
    rows: [
      {
        id: "row_header",
        cells: [1],
        columns: [
          {
            id: "col_header",
            contents: [
              {
                id: "hdr_logo",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"font-size: 24px; font-weight: 800; text-align: center; letter-spacing: 2px; color: #111827; font-family: sans-serif;\">CLOTIO.</div>"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff"
            }
          }
        ],
        values: {
          backgroundColor: "#ffffff",
          padding: "10px 0px"
        }
      },
      {
        id: "row_hero",
        cells: [1],
        columns: [
          {
            id: "col_hero",
            contents: [
              {
                id: "hero_img",
                type: "image",
                values: {
                  containerPadding: "10px 20px",
                  src: {
                    url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
                  },
                  textAlign: "center"
                }
              },
              {
                id: "hero_heading",
                type: "text",
                values: {
                  containerPadding: "20px 20px 10px",
                  text: "<h2 style=\"font-size: 28px; font-weight: 800; font-family: sans-serif; text-align: center; color: #111827; margin: 0;\">Mind-blowing. Head-turning.</h2>"
                }
              },
              {
                id: "hero_desc",
                type: "text",
                values: {
                  containerPadding: "10px 30px 20px",
                  text: "<p style=\"font-size: 15px; color: #4b5563; font-family: sans-serif; text-align: center; line-height: 1.5; margin: 0;\">The new MacBook Pro launches today. Supercharged by next-generation silicon, it brings power and efficiency that redefines what is possible.</p>"
                }
              },
              {
                id: "hero_btn",
                type: "button",
                values: {
                  containerPadding: "10px 10px 30px",
                  buttonColors: {
                    color: "#FFFFFF",
                    backgroundColor: "#111827"
                  },
                  fontSize: "15px",
                  textAlign: "center",
                  padding: "12px 30px",
                  borderRadius: "9999px",
                  text: "Shop MacBook Pro"
                }
              }
            ],
            values: {
              backgroundColor: "#f9fafb",
              padding: "20px"
            }
          }
        ],
        values: {
          backgroundColor: "#f9fafb",
          padding: "0"
        }
      },
      {
        id: "row_products",
        cells: [1, 1],
        columns: [
          {
            id: "col_prod_1",
            contents: [
              {
                id: "prod_img_1",
                type: "image",
                values: {
                  containerPadding: "15px",
                  src: {
                    url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80"
                  },
                  textAlign: "center"
                }
              },
              {
                id: "prod_txt_1",
                type: "text",
                values: {
                  containerPadding: "10px 15px",
                  text: "<h3 style=\"font-size: 16px; font-weight: 700; font-family: sans-serif; text-align: center; color: #111827; margin: 0 0 5px;\">iPhone 15 Pro</h3><p style=\"font-size: 14px; color: #6b7280; font-family: sans-serif; text-align: center; margin: 0;\">From $999</p>"
                }
              },
              {
                id: "prod_btn_1",
                type: "button",
                values: {
                  containerPadding: "10px 10px 20px",
                  buttonColors: {
                    color: "#6366f1",
                    backgroundColor: "transparent",
                    borderColor: "#6366f1"
                  },
                  fontSize: "13px",
                  textAlign: "center",
                  padding: "8px 20px",
                  borderRadius: "6px",
                  text: "Learn More"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff",
              padding: "10px"
            }
          },
          {
            id: "col_prod_2",
            contents: [
              {
                id: "prod_img_2",
                type: "image",
                values: {
                  containerPadding: "15px",
                  src: {
                    url: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=300&q=80"
                  },
                  textAlign: "center"
                }
              },
              {
                id: "prod_txt_2",
                type: "text",
                values: {
                  containerPadding: "10px 15px",
                  text: "<h3 style=\"font-size: 16px; font-weight: 700; font-family: sans-serif; text-align: center; color: #111827; margin: 0 0 5px;\">Apple Watch Ultra</h3><p style=\"font-size: 14px; color: #6b7280; font-family: sans-serif; text-align: center; margin: 0;\">From $799</p>"
                }
              },
              {
                id: "prod_btn_2",
                type: "button",
                values: {
                  containerPadding: "10px 10px 20px",
                  buttonColors: {
                    color: "#6366f1",
                    backgroundColor: "transparent",
                    borderColor: "#6366f1"
                  },
                  fontSize: "13px",
                  textAlign: "center",
                  padding: "8px 20px",
                  borderRadius: "6px",
                  text: "Learn More"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff",
              padding: "10px"
            }
          }
        ],
        values: {
          backgroundColor: "#f3f4f6",
          padding: "20px 10px"
        }
      },
      {
        id: "row_footer",
        cells: [1],
        columns: [
          {
            id: "col_footer",
            contents: [
              {
                id: "ftr_text",
                type: "text",
                values: {
                  containerPadding: "20px",
                  text: "<div style=\"font-size: 12px; color: #9ca3af; text-align: center; font-family: sans-serif; line-height: 1.5;\">© 2026 CLOTIO. All rights reserved.<br>123 Infinite Loop, Cupertino, CA 95014<br><a href=\"#\" style=\"color: #6366f1; text-decoration: underline;\">Unsubscribe</a> from this list.</div>"
                }
              }
            ],
            values: {
              backgroundColor: "#111827"
            }
          }
        ],
        values: {
          backgroundColor: "#111827",
          padding: "10px 0px"
        }
      }
    ]
  }
};

export const summerJuiceTemplate = {
  counters: {
    u_row: 5,
    u_column: 5,
    u_content_text: 8,
    u_content_image: 3,
    u_content_button: 2
  },
  body: {
    id: "juice_body",
    rows: [
      {
        id: "juice_hdr",
        cells: [1],
        columns: [
          {
            id: "juice_hdr_col",
            contents: [
              {
                id: "juice_logo",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"font-size: 26px; font-weight: 800; text-align: center; letter-spacing: 3px; color: #d97706; font-family: sans-serif;\">Joosy.</div>"
                }
              }
            ],
            values: {
              backgroundColor: "#fffdfa"
            }
          }
        ],
        values: {
          backgroundColor: "#fffdfa",
          padding: "10px 0px"
        }
      },
      {
        id: "juice_banner",
        cells: [1],
        columns: [
          {
            id: "juice_banner_col",
            contents: [
              {
                id: "juice_banner_txt",
                type: "text",
                values: {
                  containerPadding: "10px",
                  text: "<div style=\"font-size: 14px; font-weight: 700; text-align: center; letter-spacing: 1px; color: #ffffff; font-family: sans-serif;\">EXCLUSIVE OFFER: EXTRA 10% OFF STARTER BUNDLE</div>"
                }
              }
            ],
            values: {
              backgroundColor: "#f59e0b"
            }
          }
        ],
        values: {
          backgroundColor: "#f59e0b",
          padding: "0px"
        }
      },
      {
        id: "juice_hero",
        cells: [1],
        columns: [
          {
            id: "juice_hero_col",
            contents: [
              {
                id: "juice_hero_title",
                type: "text",
                values: {
                  containerPadding: "20px 20px 10px",
                  text: "<h1 style=\"font-size: 28px; font-weight: 800; font-family: sans-serif; text-align: center; color: #1f2937; line-height: 1.3;\">An ever-refreshing<br>beverage option</h1>"
                }
              },
              {
                id: "juice_hero_desc",
                type: "text",
                values: {
                  containerPadding: "10px 30px 15px",
                  text: "<p style=\"font-size: 15px; color: #4b5563; font-family: sans-serif; text-align: center; line-height: 1.6;\">Welcome to Joosy, where each refreshing drink embodies an opportunity to craft extraordinary moments in life.</p>"
                }
              },
              {
                id: "juice_hero_btn",
                type: "button",
                values: {
                  containerPadding: "10px 10px 20px",
                  buttonColors: {
                    color: "#FFFFFF",
                    backgroundColor: "#f97316"
                  },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 24px",
                  borderRadius: "9999px",
                  text: "Extra 10% Off"
                }
              },
              {
                id: "juice_cans_img",
                type: "image",
                values: {
                  containerPadding: "10px 20px",
                  src: {
                    url: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80"
                  },
                  textAlign: "center"
                }
              }
            ],
            values: {
              backgroundColor: "#fef3c7"
            }
          }
        ],
        values: {
          backgroundColor: "#fef3c7",
          padding: "30px 10px"
        }
      },
      {
        id: "juice_savor",
        cells: [1],
        columns: [
          {
            id: "juice_savor_col",
            contents: [
              {
                id: "juice_savor_title",
                type: "text",
                values: {
                  containerPadding: "20px 20px 10px",
                  text: "<h2 style=\"font-size: 24px; font-weight: 800; font-family: sans-serif; text-align: center; color: #b45309;\">Savor your own custom<br>refreshing drink</h2>"
                }
              },
              {
                id: "juice_savor_desc",
                type: "text",
                values: {
                  containerPadding: "10px 30px 20px",
                  text: "<p style=\"font-size: 15px; color: #4b5563; font-family: sans-serif; text-align: center; line-height: 1.6;\">Experience Tailored Refreshment, Indulge in the Delight of Crafting Your Own Customized, Refreshing Beverage.</p>"
                }
              },
              {
                id: "juice_glass_img",
                type: "image",
                values: {
                  containerPadding: "10px 20px 20px",
                  src: {
                    url: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=500&q=80"
                  },
                  textAlign: "center"
                }
              },
              {
                id: "juice_coupon_box",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"border: 2px dashed #d97706; padding: 15px; background-color: #fffbeb; font-family: sans-serif; font-size: 14px; color: #78350f; text-align: center; border-radius: 8px;\">Extra 10% Off MayYou starter KIT.<br>Use Code: <b>MAYYOU872JAKA</b> at checkout!</div>"
                }
              },
              {
                id: "juice_savor_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px 10px",
                  buttonColors: {
                    color: "#FFFFFF",
                    backgroundColor: "#b45309"
                  },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "12px 28px",
                  borderRadius: "8px",
                  text: "Shop Starter Kit"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff",
              padding: "20px"
            }
          }
        ],
        values: {
          backgroundColor: "#ffffff",
          padding: "20px 10px"
        }
      },
      {
        id: "juice_ftr",
        cells: [1],
        columns: [
          {
            id: "juice_ftr_col",
            contents: [
              {
                id: "juice_ftr_txt",
                type: "text",
                values: {
                  containerPadding: "20px",
                  text: "<div style=\"font-size: 12px; color: #92400e; text-align: center; font-family: sans-serif; line-height: 1.5;\">© 2026 Joosy Inc. All rights reserved.<br>123 Fresh Squeezed Blvd, Orlando, FL 32801<br><a href=\"#\" style=\"color: #b45309; text-decoration: underline;\">Unsubscribe</a> from this list.</div>"
                }
              }
            ],
            values: {
              backgroundColor: "#fef3c7"
            }
          }
        ],
        values: {
          backgroundColor: "#fef3c7",
          padding: "10px 0px"
        }
      }
    ]
  }
};

export const webinarifyTemplate = {
  counters: {
    u_row: 5,
    u_column: 6,
    u_content_text: 9,
    u_content_image: 3,
    u_content_button: 1,
    u_content_divider: 1
  },
  body: {
    id: "webinar_body",
    rows: [
      {
        id: "web_hdr",
        cells: [1],
        columns: [
          {
            id: "web_hdr_col",
            contents: [
              {
                id: "web_logo",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"font-size: 24px; font-weight: 800; color: #2563eb; font-family: sans-serif; display: inline-block;\">Webinarify</div>"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff"
            }
          }
        ],
        values: {
          backgroundColor: "#ffffff",
          padding: "10px 20px"
        }
      },
      {
        id: "web_hero",
        cells: [1],
        columns: [
          {
            id: "web_hero_col",
            contents: [
              {
                id: "web_date",
                type: "text",
                values: {
                  containerPadding: "10px 20px 5px",
                  text: "<div style=\"font-size: 13px; font-weight: 700; color: #2563eb; font-family: sans-serif;\">Webinar | Thu, 16 Nov | 6:00 PM</div>"
                }
              },
              {
                id: "web_title",
                type: "text",
                values: {
                  containerPadding: "5px 20px 15px",
                  text: "<h1 style=\"font-size: 26px; font-weight: 800; font-family: sans-serif; color: #111827; margin: 0; line-height: 1.3;\">Regarding the Core Element<br>in the Design World</h1>"
                }
              },
              {
                id: "web_divider",
                type: "divider",
                values: {
                  containerPadding: "10px 20px",
                  border: { borderTopWidth: "1px", borderTopStyle: "solid", borderTopColor: "#e5e7eb" }
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff"
            }
          }
        ],
        values: {
          backgroundColor: "#ffffff",
          padding: "20px 0px"
        }
      },
      {
        id: "web_speakers",
        cells: [1, 1, 1],
        columns: [
          {
            id: "web_spk_col_1",
            contents: [
              {
                id: "web_spk_img_1",
                type: "image",
                values: {
                  containerPadding: "10px",
                  src: {
                    url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80"
                  },
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  autoWidth: false,
                  textAlign: "center"
                }
              },
              {
                id: "web_spk_info_1",
                type: "text",
                values: {
                  containerPadding: "5px 10px",
                  text: "<div style=\"text-align: center; font-family: sans-serif;\"><b style=\"font-size: 14px; color: #111827;\">Bryan Gonzalez</b><br><span style=\"font-size: 12px; color: #6b7280;\">Head of Design</span></div>"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff",
              padding: "10px"
            }
          },
          {
            id: "web_spk_col_2",
            contents: [
              {
                id: "web_spk_img_2",
                type: "image",
                values: {
                  containerPadding: "10px",
                  src: {
                    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                  },
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  autoWidth: false,
                  textAlign: "center"
                }
              },
              {
                id: "web_spk_info_2",
                type: "text",
                values: {
                  containerPadding: "5px 10px",
                  text: "<div style=\"text-align: center; font-family: sans-serif;\"><b style=\"font-size: 14px; color: #111827;\">Stefano William</b><br><span style=\"font-size: 12px; color: #6b7280;\">CEO of Yotubo</span></div>"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff",
              padding: "10px"
            }
          },
          {
            id: "web_spk_col_3",
            contents: [
              {
                id: "web_spk_img_3",
                type: "image",
                values: {
                  containerPadding: "10px",
                  src: {
                    url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                  },
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  autoWidth: false,
                  textAlign: "center"
                }
              },
              {
                id: "web_spk_info_3",
                type: "text",
                values: {
                  containerPadding: "5px 10px",
                  text: "<div style=\"text-align: center; font-family: sans-serif;\"><b style=\"font-size: 14px; color: #111827;\">Emanuel Rodrigo</b><br><span style=\"font-size: 12px; color: #6b7280;\">VP of Design</span></div>"
                }
              }
            ],
            values: {
              backgroundColor: "#ffffff",
              padding: "10px"
            }
          }
        ],
        values: {
          backgroundColor: "#ffffff",
          padding: "20px 10px"
        }
      },
      {
        id: "web_desc_row",
        cells: [1],
        columns: [
          {
            id: "web_desc_col",
            contents: [
              {
                id: "web_desc_txt",
                type: "text",
                values: {
                  containerPadding: "10px 20px 20px",
                  text: "<div style=\"font-size: 15px; color: #374151; font-family: sans-serif; text-align: center; line-height: 1.6;\"><b>Webinar on Zoom • Duration 90 min</b><br>If you want to stand out from the competition, you need to know the latest design trends. Learn them all in our special design webinar.</div>"
                }
              },
              {
                id: "web_register_btn",
                type: "button",
                values: {
                  containerPadding: "10px 10px 20px",
                  buttonColors: {
                    color: "#FFFFFF",
                    backgroundColor: "#2563eb"
                  },
                  fontSize: "15px",
                  textAlign: "center",
                  padding: "12px 28px",
                  borderRadius: "6px",
                  text: "Register Now"
                }
              }
            ],
            values: {
              backgroundColor: "#f3f4f6"
            }
          }
        ],
        values: {
          backgroundColor: "#f3f4f6",
          padding: "30px 10px"
        }
      },
      {
        id: "web_ftr",
        cells: [1],
        columns: [
          {
            id: "web_ftr_col",
            contents: [
              {
                id: "web_ftr_txt",
                type: "text",
                values: {
                  containerPadding: "20px",
                  text: "<div style=\"font-size: 12px; color: #9ca3af; text-align: center; font-family: sans-serif; line-height: 1.5;\">© 2026 Webinarify Inc. All rights reserved.<br>456 Knowledge Way, Tech City, TX 75001<br><a href=\"#\" style=\"color: #2563eb; text-decoration: underline;\">Unsubscribe</a> from this list.</div>"
                }
              }
            ],
            values: {
              backgroundColor: "#111827"
            }
          }
        ],
        values: {
          backgroundColor: "#111827",
          padding: "10px 0px"
        }
      }
    ]
  }
};

export const fashionSaleTemplate = {
  counters: {
    u_row: 3,
    u_column: 3,
    u_content_text: 5,
    u_content_image: 3,
    u_content_button: 2
  },
  body: {
    id: "fashion_body",
    rows: [
      {
        id: "fsh_hdr",
        cells: [1],
        columns: [
          {
            id: "fsh_hdr_col",
            contents: [
              {
                id: "fsh_logo",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"font-size: 28px; font-weight: 900; text-align: center; color: #111827; font-family: 'Helvetica Neue', Arial, sans-serif; letter-spacing: 4px;\">V O G U E.</div>"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#ffffff", padding: "10px" }
      },
      {
        id: "fsh_hero",
        cells: [1],
        columns: [
          {
            id: "fsh_hero_col",
            contents: [
              {
                id: "fsh_hero_title",
                type: "text",
                values: {
                  containerPadding: "20px 10px 5px",
                  text: "<h1 style=\"font-size: 36px; font-weight: 800; text-align: center; font-family: sans-serif; color: #ec4899; margin: 0;\">MID-SEASON SALE</h1>"
                }
              },
              {
                id: "fsh_hero_sub",
                type: "text",
                values: {
                  containerPadding: "5px 10px 15px",
                  text: "<div style=\"font-size: 18px; text-align: center; font-family: sans-serif; color: #4b5563;\">UP TO <b>50% OFF</b> EVERY THING</div>"
                }
              },
              {
                id: "fsh_coupon",
                type: "text",
                values: {
                  containerPadding: "10px 20px",
                  text: "<div style=\"border: 1px solid #e5e7eb; padding: 10px; background-color: #f9fafb; font-size: 14px; text-align: center; font-family: monospace; letter-spacing: 1px; color: #111827;\">USE CODE: <b>FASHION50</b></div>"
                }
              },
              {
                id: "fsh_hero_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#ec4899" },
                  fontSize: "15px",
                  textAlign: "center",
                  padding: "12px 32px",
                  borderRadius: "0px",
                  text: "SHOP THE SALE"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#ffffff", padding: "20px 10px" }
      },
      {
        id: "fsh_gallery",
        cells: [1, 1],
        columns: [
          {
            id: "fsh_gal_col_1",
            contents: [
              {
                id: "fsh_gal_img_1",
                type: "image",
                values: {
                  containerPadding: "10px",
                  src: { url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=300&q=80" },
                  textAlign: "center"
                }
              },
              {
                id: "fsh_gal_txt_1",
                type: "text",
                values: {
                  containerPadding: "5px 10px",
                  text: "<div style=\"text-align: center; font-family: sans-serif; font-size: 14px; font-weight: 700; color: #111827;\">Summer Dresses</div>"
                }
              }
            ],
            values: { backgroundColor: "#faf5ff" }
          },
          {
            id: "fsh_gal_col_2",
            contents: [
              {
                id: "fsh_gal_img_2",
                type: "image",
                values: {
                  containerPadding: "10px",
                  src: { url: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=300&q=80" },
                  textAlign: "center"
                }
              },
              {
                id: "fsh_gal_txt_2",
                type: "text",
                values: {
                  containerPadding: "5px 10px",
                  text: "<div style=\"text-align: center; font-family: sans-serif; font-size: 14px; font-weight: 700; color: #111827;\">New Accessories</div>"
                }
              }
            ],
            values: { backgroundColor: "#faf5ff" }
          }
        ],
        values: { backgroundColor: "#faf5ff", padding: "15px 10px" }
      }
    ]
  }
};

export const appPromoTemplate = {
  counters: {
    u_row: 2,
    u_column: 2,
    u_content_text: 4,
    u_content_image: 2,
    u_content_button: 2
  },
  body: {
    id: "app_body",
    rows: [
      {
        id: "app_hero",
        cells: [1],
        columns: [
          {
            id: "app_hero_col",
            contents: [
              {
                id: "app_logo",
                type: "text",
                values: {
                  containerPadding: "10px",
                  text: "<div style=\"font-size: 18px; font-weight: 700; color: #6366f1; font-family: sans-serif;\">⭐ APPFY</div>"
                }
              },
              {
                id: "app_title",
                type: "text",
                values: {
                  containerPadding: "20px 10px 10px",
                  text: "<h1 style=\"font-size: 30px; font-weight: 800; font-family: sans-serif; color: #ffffff; line-height: 1.3;\">Our Mobile App<br>is officially here!</h1>"
                }
              },
              {
                id: "app_desc",
                type: "text",
                values: {
                  containerPadding: "10px 10px 25px",
                  text: "<p style=\"font-size: 15px; color: #a5b4fc; font-family: sans-serif; line-height: 1.5;\">Get the best onboarding experience right on your phone. Send, track, and design visual structures directly on the move.</p>"
                }
              },
              {
                id: "app_img",
                type: "image",
                values: {
                  containerPadding: "10px 0px 0px",
                  src: { url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=500&q=80" },
                  textAlign: "center"
                }
              }
            ],
            values: { backgroundColor: "#1e1b4b", padding: "30px 20px 0px" }
          }
        ],
        values: { backgroundColor: "#1e1b4b", padding: "0px" }
      },
      {
        id: "app_store_row",
        cells: [1, 1],
        columns: [
          {
            id: "store_col_1",
            contents: [
              {
                id: "btn_ios",
                type: "button",
                values: {
                  containerPadding: "10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#111827" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  text: "Download for iOS"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          },
          {
            id: "store_col_2",
            contents: [
              {
                id: "btn_android",
                type: "button",
                values: {
                  containerPadding: "10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#111827" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 20px",
                  borderRadius: "6px",
                  text: "Download for Android"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#ffffff", padding: "20px 10px" }
      }
    ]
  }
};

export const skincareBrandTemplate = {
  counters: {
    u_row: 2,
    u_column: 2,
    u_content_text: 4,
    u_content_image: 2,
    u_content_button: 1
  },
  body: {
    id: "skin_body",
    rows: [
      {
        id: "skin_hdr",
        cells: [1],
        columns: [
          {
            id: "skin_hdr_col",
            contents: [
              {
                id: "skin_logo",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"font-size: 20px; font-weight: 500; text-align: center; color: #4338ca; font-family: serif; letter-spacing: 5px;\">S K I N C I N.</div>"
                }
              }
            ],
            values: { backgroundColor: "#fffbf7" }
          }
        ],
        values: { backgroundColor: "#fffbf7", padding: "10px 0px" }
      },
      {
        id: "skin_hero",
        cells: [1],
        columns: [
          {
            id: "skin_hero_col",
            contents: [
              {
                id: "skin_img",
                type: "image",
                values: {
                  containerPadding: "10px 20px 20px",
                  src: { url: "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=400&q=80" },
                  textAlign: "center"
                }
              },
              {
                id: "skin_title",
                type: "text",
                values: {
                  containerPadding: "10px 20px",
                  text: "<h1 style=\"font-size: 24px; font-weight: 400; font-family: serif; text-align: center; color: #4338ca; margin: 0;\">Reveal Your Natural Glow</h1>"
                }
              },
              {
                id: "skin_desc",
                type: "text",
                values: {
                  containerPadding: "10px 30px 20px",
                  text: "<p style=\"font-size: 14px; font-family: sans-serif; color: #4b5563; text-align: center; line-height: 1.6; margin: 0;\">Formulated with clean, organic botanical ingredients to hydrate and protect your skin daily. Gentle, nourishing, and effective.</p>"
                }
              },
              {
                id: "skin_btn",
                type: "button",
                values: {
                  containerPadding: "10px 10px 30px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#4338ca" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 24px",
                  borderRadius: "0px",
                  text: "Shop Collection"
                }
              }
            ],
            values: { backgroundColor: "#fffbf7" }
          }
        ],
        values: { backgroundColor: "#fffbf7", padding: "10px" }
      }
    ]
  }
};

export const orderConfirmationTemplate = {
  counters: { u_row: 1, u_column: 1, u_content_text: 2, u_content_button: 1 },
  body: {
    id: "receipt_body",
    rows: [
      {
        id: "receipt_row",
        cells: [1],
        columns: [
          {
            id: "receipt_col",
            contents: [
              {
                id: "rec_hdr",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"font-size: 20px; font-weight: 800; color: #10b981; font-family: sans-serif; text-align: center;\">Order Confirmed!</div>"
                }
              },
              {
                id: "rec_desc",
                type: "text",
                values: {
                  containerPadding: "10px 20px",
                  text: "<div style=\"font-family: sans-serif; font-size: 15px; color: #374151;\">Hi there,<br><br>Thank you for shopping with us! Your order <b>#109482</b> has been received and is being processed.<br><br><b>Items Ordered:</b><br>- Premium Wireless Headphones x 1 ($99.00)<br><br><b>Total: $99.00</b></div>"
                }
              },
              {
                id: "rec_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#10b981" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 24px",
                  borderRadius: "6px",
                  text: "Track Order Status"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#f9fafb", padding: "20px 10px" }
      }
    ]
  }
};

export const feedbackSurveyTemplate = {
  counters: { u_row: 1, u_column: 1, u_content_text: 3, u_content_button: 1 },
  body: {
    id: "survey_body",
    rows: [
      {
        id: "survey_row",
        cells: [1],
        columns: [
          {
            id: "survey_col",
            contents: [
              {
                id: "srv_title",
                type: "text",
                values: {
                  containerPadding: "20px 10px 10px",
                  text: "<h1 style=\"font-size: 24px; font-weight: 800; font-family: sans-serif; text-align: center; color: #2563eb;\">How did we do?</h1>"
                }
              },
              {
                id: "srv_desc",
                type: "text",
                values: {
                  containerPadding: "10px 20px",
                  text: "<p style=\"font-size: 15px; font-family: sans-serif; color: #4b5563; text-align: center; line-height: 1.5;\">We are always looking to improve our service. Please take a quick moment to rate your experience with us.</p>"
                }
              },
              {
                id: "srv_stars",
                type: "text",
                values: {
                  containerPadding: "15px",
                  text: "<div style=\"font-size: 32px; text-align: center; letter-spacing: 5px;\">⭐ ⭐ ⭐ ⭐ ⭐</div>"
                }
              },
              {
                id: "srv_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#2563eb" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 24px",
                  borderRadius: "6px",
                  text: "Share Your Feedback"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#eff6ff", padding: "30px 10px" }
      }
    ]
  }
};

export const welcomeOnboardingTemplate = {
  counters: { u_row: 1, u_column: 1, u_content_text: 2, u_content_button: 1 },
  body: {
    id: "welcome_body",
    rows: [
      {
        id: "welcome_row",
        cells: [1],
        columns: [
          {
            id: "welcome_col",
            contents: [
              {
                id: "wel_title",
                type: "text",
                values: {
                  containerPadding: "20px 10px 10px",
                  text: "<h1 style=\"font-size: 26px; font-weight: 800; font-family: sans-serif; text-align: center; color: #8b5cf6;\">Welcome to the Team!</h1>"
                }
              },
              {
                id: "wel_desc",
                type: "text",
                values: {
                  containerPadding: "10px 20px",
                  text: "<div style=\"font-family: sans-serif; font-size: 15px; color: #4b5563; line-height: 1.6;\">We're thrilled to have you! To get started, please follow these steps:<br><br>✅ <b>Step 1:</b> Verify your user account credentials.<br>✅ <b>Step 2:</b> Customize your personal settings and profile layout.<br>✅ <b>Step 3:</b> Invite your first teammate to join!</div>"
                }
              },
              {
                id: "wel_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#8b5cf6" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 24px",
                  borderRadius: "6px",
                  text: "Go to Dashboard"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#f5f3ff", padding: "30px 10px" }
      }
    ]
  }
};

export const abandonedCartTemplate = {
  counters: { u_row: 1, u_column: 1, u_content_text: 2, u_content_button: 1, u_content_image: 1 },
  body: {
    id: "cart_body",
    rows: [
      {
        id: "cart_row",
        cells: [1],
        columns: [
          {
            id: "cart_col",
            contents: [
              {
                id: "crt_title",
                type: "text",
                values: {
                  containerPadding: "20px 10px 10px",
                  text: "<h1 style=\"font-size: 24px; font-weight: 800; font-family: sans-serif; text-align: center; color: #f97316;\">Did you forget something?</h1>"
                }
              },
              {
                id: "crt_desc",
                type: "text",
                values: {
                  containerPadding: "10px 20px",
                  text: "<p style=\"font-size: 15px; font-family: sans-serif; color: #4b5563; text-align: center; line-height: 1.5;\">We noticed you left items in your shopping cart. Don't worry, we saved them for you. Return now to complete your order!</p>"
                }
              },
              {
                id: "crt_img",
                type: "image",
                values: {
                  containerPadding: "10px",
                  src: { url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80" },
                  textAlign: "center"
                }
              },
              {
                id: "crt_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#f97316" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 24px",
                  borderRadius: "6px",
                  text: "Complete Checkout"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#fff7ed", padding: "30px 10px" }
      }
    ]
  }
};

export const blackFridayTemplate = {
  counters: { u_row: 1, u_column: 1, u_content_text: 2, u_content_button: 1 },
  body: {
    id: "bf_body",
    rows: [
      {
        id: "bf_row",
        cells: [1],
        columns: [
          {
            id: "bf_col",
            contents: [
              {
                id: "bf_title",
                type: "text",
                values: {
                  containerPadding: "30px 10px 10px",
                  text: "<h1 style=\"font-size: 36px; font-weight: 900; font-family: sans-serif; text-align: center; color: #facc15; margin:0;\">BLACK FRIDAY</h1><h2 style=\"font-size: 20px; font-weight: 700; font-family: sans-serif; text-align: center; color: #ffffff; margin: 5px 0 0;\">SUPER SALE</h2>"
                }
              },
              {
                id: "bf_desc",
                type: "text",
                values: {
                  containerPadding: "10px 20px 20px",
                  text: "<p style=\"font-size: 16px; font-family: sans-serif; color: #d1d5db; text-align: center; line-height: 1.5;\">Get up to <b>70% OFF</b> sitewide. Limited time only. Use code <b>BLACK70</b> at checkout!</p>"
                }
              },
              {
                id: "bf_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px 30px",
                  buttonColors: { color: "#000000", backgroundColor: "#facc15" },
                  fontSize: "15px",
                  textAlign: "center",
                  padding: "12px 28px",
                  borderRadius: "0px",
                  text: "SHOP THE SALE NOW"
                }
              }
            ],
            values: { backgroundColor: "#000000" }
          }
        ],
        values: { backgroundColor: "#111827", padding: "30px 10px" }
      }
    ]
  }
};

export const blogDigestTemplate = {
  counters: { u_row: 1, u_column: 1, u_content_text: 2, u_content_button: 1, u_content_image: 1 },
  body: {
    id: "blog_body",
    rows: [
      {
        id: "blog_row",
        cells: [1],
        columns: [
          {
            id: "blog_col",
            contents: [
              {
                id: "blg_title",
                type: "text",
                values: {
                  containerPadding: "20px 10px 10px",
                  text: "<h1 style=\"font-size: 24px; font-weight: 800; font-family: sans-serif; text-align: center; color: #1e293b;\">Fresh Off The Press</h1>"
                }
              },
              {
                id: "blg_img",
                type: "image",
                values: {
                  containerPadding: "10px 20px",
                  src: { url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=500&q=80" },
                  textAlign: "center"
                }
              },
              {
                id: "blg_desc",
                type: "text",
                values: {
                  containerPadding: "10px 20px",
                  text: "<h3 style=\"font-size: 18px; font-weight: 700; font-family: sans-serif; color: #1e293b; margin: 0 0 10px;\">10 Tips for Modern Web Design</h3><p style=\"font-size: 14px; font-family: sans-serif; color: #64748b; line-height: 1.5; margin:0;\">Learn the core principles of responsive layouts, sleek dark modes, and modern typography hierarchy in our latest publication.</p>"
                }
              },
              {
                id: "blg_btn",
                type: "button",
                values: {
                  containerPadding: "20px 10px",
                  buttonColors: { color: "#FFFFFF", backgroundColor: "#0f172a" },
                  fontSize: "14px",
                  textAlign: "center",
                  padding: "10px 24px",
                  borderRadius: "6px",
                  text: "Read Full Article"
                }
              }
            ],
            values: { backgroundColor: "#ffffff" }
          }
        ],
        values: { backgroundColor: "#f1f5f9", padding: "30px 10px" }
      }
    ]
  }
};
