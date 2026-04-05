import React, { useState, useEffect } from "react";
import { Typography, Card, CardContent, CardMedia, List, ListItem, ListItemText, Divider } from "@mui/material";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetchModel(`http://localhost:3000/photosOfUser/${userId}`)
      .then((data) => setPhotos(data))
      .catch((err) => console.log(err));
  }, [userId]);

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div style={{ padding: "20px" }}>
      {photos.length === 0 ? (
        <Typography>No photos found for this user.</Typography>
      ) : (
        photos.map((photo) => (
          <Card key={photo._id} style={{ marginBottom: "30px" }}>
            <CardMedia
              component="img"
              image={`/images/${photo.file_name}`}
              alt="User upload"
            />
            <CardContent>
              <Typography variant="caption" color="textSecondary">
                Date: {formatDate(photo.date_time)}
              </Typography>
              <Typography variant="h6" style={{ marginTop: "10px" }}>
                Comments
              </Typography>
              <List>
                {photo.comments &&
                  photo.comments.map((comment) => (
                    <React.Fragment key={comment._id}>
                      <ListItem alignItems="flex-start" style={{ paddingLeft: 0 }}>
                        <ListItemText
                          primary={
                            <Link
                              to={`/users/${comment.user._id}`}
                              style={{ textDecoration: "none", color: "#1976d2" }}
                            >
                              <strong>
                                {comment.user.first_name} {comment.user.last_name}
                              </strong>
                            </Link>
                          }
                          secondary={
                            <React.Fragment>
                              <Typography
                                component="span"
                                variant="caption"
                                color="textSecondary"
                                display="block"
                              >
                                {formatDate(comment.date_time)}
                              </Typography>
                              <Typography component="span" variant="body2">
                                {comment.comment}
                              </Typography>
                            </React.Fragment>
                          }
                        />
                      </ListItem>
                      <Divider />
                    </React.Fragment>
                  ))}
              </List>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}

export default UserPhotos;