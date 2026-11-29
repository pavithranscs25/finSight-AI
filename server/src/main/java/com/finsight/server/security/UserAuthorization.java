
package com.finsight.server.security;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Component;

@Component
public class UserAuthorization {

    public void verifyUserAccess(
            Long requestedUserId,
            Long authenticatedUserId
    ) {

        if (authenticatedUserId == null ||
                !authenticatedUserId.equals(requestedUserId)) {

            throw new AccessDeniedException(
                    "You are not authorized to access this user's data"
            );
        }
    }
}
